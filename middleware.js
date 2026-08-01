// Edge Middleware - branded password gate for the internal kits.
//
// Three tiers, two passwords, and the tier is signed INTO the cookie so a
// Tier 2 login can never open Tier 1.
//
//   /marketing  Tier 1  main account only   KIT_PW_MAIN   scope "main"
//   /amplify    Tier 2  community           KIT_PW_COMM   scope "comm"
//   /raid       Tier 3  community           KIT_PW_COMM   scope "comm"
//
// The kit HTML is never sent to the browser without a valid, correctly
// scoped cookie, so this is real server-side protection.

export const config = {
  matcher: [
    "/marketing", "/marketing.html",
    "/amplify", "/amplify.html",
    "/raid", "/raid.html",
  ],
};

// Secrets live in Vercel environment variables, never in source.
// If any are missing the gate fails CLOSED (503), it never falls open.
const SECRET = process.env.KIT_SECRET;
const COOKIE = "pippo_kit";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const TIERS = {
  "/marketing": { password: process.env.KIT_PW_MAIN, scope: "main", allows: ["main"] },
  "/amplify":   { password: process.env.KIT_PW_COMM, scope: "comm", allows: ["main", "comm"] },
  "/raid":      { password: process.env.KIT_PW_COMM, scope: "comm", allows: ["main", "comm"] },
};

function tierFor(path) {
  return TIERS[path.replace(/\.html$/, "")] || null;
}

const enc = new TextEncoder();

async function hmac(value) {
  const key = await crypto.subtle.importKey(
    "raw", enc.encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(value));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function makeToken(scope) {
  const payload = scope + "." + String(Date.now() + MAX_AGE * 1000);
  return payload + "." + (await hmac(payload));
}

/** returns the scope string if the token is authentic and unexpired, else null */
async function tokenScope(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [scope, exp, sig] = parts;
  if (!/^[a-z]{1,12}$/.test(scope)) return null;
  if (!/^\d{10,16}$/.test(exp) || Number(exp) < Date.now()) return null;
  if (!safeEqual(sig, await hmac(scope + "." + exp))) return null;
  return scope;
}

function readCookie(request, name) {
  const raw = request.headers.get("cookie") || "";
  for (const part of raw.split(";")) {
    const kv = part.trim();
    const eq = kv.indexOf("=");
    if (eq !== -1 && kv.slice(0, eq) === name) return decodeURIComponent(kv.slice(eq + 1));
  }
  return null;
}

function loginPage(path, failed, tierName) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0B0908">
<meta name="robots" content="noindex, nofollow">
<title>$PIPPO - Internal</title>
<link rel="icon" href="/logo-pippo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600;700;800;900&display=swap">
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{
    min-height:100dvh;display:grid;place-items:center;padding:1.5rem;
    font-family:"Inter Tight",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
    letter-spacing:-.012em;-webkit-font-smoothing:antialiased;color:#F2E9DC;
    background:
      radial-gradient(900px 520px at 50% -10%, rgba(219,176,140,.16), transparent 62%),
      radial-gradient(620px 380px at 82% 18%, rgba(201,142,73,.09), transparent 60%),
      #0B0908;
  }
  .box{
    width:min(100%,384px);text-align:center;
    background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02));
    border:1px solid rgba(219,176,140,.22);border-radius:22px;
    padding:2.3rem 1.8rem 1.9rem;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 40px 80px -40px rgba(0,0,0,.95);
  }
  .avatar{
    width:66px;height:66px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 1.15rem;
    border:1px solid rgba(219,176,140,.35);box-shadow:0 10px 30px -14px rgba(219,176,140,.7);
  }
  .kicker{
    display:block;font-size:.63rem;font-weight:800;letter-spacing:.22em;
    text-transform:uppercase;color:#A99B89;margin-bottom:.6rem;
  }
  h1{font-size:1.42rem;font-weight:800;letter-spacing:-.035em;line-height:1.18}
  h1 em{font-style:normal;color:#DBB08C}
  p.sub{font-size:.85rem;line-height:1.6;color:#A99B89;margin:.6rem auto 1.5rem;max-width:30ch}
  form{display:flex;flex-direction:column;gap:.7rem}
  input{
    width:100%;font-family:inherit;font-size:1rem;color:#F2E9DC;
    background:rgba(0,0,0,.42);border:1px solid rgba(219,176,140,.28);
    border-radius:12px;padding:.92rem 1.05rem;min-height:50px;
    text-align:center;letter-spacing:.06em;transition:border-color .16s,box-shadow .16s;
  }
  input::placeholder{color:#7E756A;letter-spacing:.02em}
  input:focus{outline:none;border-color:#DBB08C;box-shadow:0 0 0 3px rgba(219,176,140,.16)}
  button{
    width:100%;font-family:inherit;font-size:.94rem;font-weight:800;cursor:pointer;
    background:#DBB08C;color:#1A1208;border:none;border-radius:999px;
    padding:.9rem 1rem;min-height:50px;
    box-shadow:0 12px 30px -12px rgba(219,176,140,.85);
    transition:background .16s,transform .12s;
  }
  button:hover{background:#F0D9BE}
  button:active{transform:scale(.98)}
  .err{
    display:${failed ? "block" : "none"};
    margin-bottom:.9rem;font-size:.8rem;font-weight:700;color:#F0B5A0;
    background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.34);
    border-radius:10px;padding:.6rem .8rem;
  }
  .foot{margin-top:1.3rem;font-size:.68rem;letter-spacing:.03em;color:#6E6659}
  .foot a{color:#94897C;text-decoration:none;border-bottom:1px solid rgba(219,176,140,.24)}
  .foot a:hover{color:#DBB08C}
</style>
</head>
<body>
  <main class="box">
    <img class="avatar" src="/logo-pippo.jpg" alt="Pippo">
    <span class="kicker">${tierName}</span>
    <h1>$PIPPO <em>internal kit</em></h1>
    <p class="sub">This one is not public. Enter the password to continue.</p>
    <div class="err">Wrong password for this kit. Try again.</div>
    <form method="POST" action="${path}">
      <input type="password" name="password" placeholder="Password" autocomplete="current-password"
             autofocus required aria-label="Password">
      <button type="submit">Unlock</button>
    </form>
    <p class="foot"><a href="/">&#8592; back to pippothedog.vercel.app</a></p>
  </main>
</body>
</html>`;
}

const NO_STORE = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
};

const TIER_NAME = { main: "Tier 1 - main account", comm: "Tier 2 - community" };

export default async function middleware(request) {
  const path = new URL(request.url).pathname;
  const tier = tierFor(path);
  if (!tier) return; // not a gated path

  // fail closed if the deployment is misconfigured
  if (!SECRET || !tier.password) {
    return new Response("Gate not configured.", {
      status: 503,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }

  const name = TIER_NAME[tier.scope] || "Internal";

  // 1. submitted the form
  if (request.method === "POST") {
    let supplied = "";
    try {
      supplied = String((await request.formData()).get("password") || "");
    } catch (_) {
      supplied = "";
    }

    if (safeEqual(supplied, tier.password)) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: path,
          "Cache-Control": "no-store",
          "Set-Cookie":
            `${COOKIE}=${encodeURIComponent(await makeToken(tier.scope))}; Path=/; ` +
            `Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
        },
      });
    }
    return new Response(loginPage(path, true, name), { status: 401, headers: NO_STORE });
  }

  // 2. already unlocked at a sufficient tier
  const scope = await tokenScope(readCookie(request, COOKIE));
  if (scope && tier.allows.indexOf(scope) !== -1) return;

  // 3. locked
  return new Response(loginPage(path, false, name), { status: 401, headers: NO_STORE });
}
