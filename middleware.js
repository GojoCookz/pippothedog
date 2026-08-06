// Edge Middleware - layered access control for the campaign kit system.
//
//   /login      PUBLIC. One password field. The password decides your scope.
//   /hub        Shows only the tiers your scope unlocks.
//   /marketing  T1  brand voice          scope: main,  admin
//   /amplify    T2  reply to our posts   scope: comm,  admin
//   /raid       T3  KOL replies          scope: comm,  admin
//   /press      T4  journalists          scope: press, admin
//   /ops        ADMIN ONLY  playbooks, scripts, homework, gameplay
//
// The scope is signed into the cookie, so a lower tier can never open a
// higher one. Passwords live in Vercel env vars and the gate fails CLOSED.

export const config = {
  matcher: [
    "/login", "/login.html",
    "/hub", "/hub.html",
    "/marketing", "/marketing.html",
    "/amplify", "/amplify.html",
    "/raid", "/raid.html",
    "/press", "/press.html",
    "/ops", "/ops.html",
    "/plan", "/plan.html",
    "/questions", "/questions.html",
    "/presentation", "/presentation.html",
    "/pitches", "/pitches.html",
    "/call", "/call.html",
    "/onboarding", "/onboarding.html",
    "/warroom", "/warroom.html",
    "/tiktok", "/tiktok.html",
    "/telegram", "/telegram.html",
    "/instagram", "/instagram.html",
    "/stocktwits", "/stocktwits.html",
    "/calendar", "/calendar.html",
    "/listings", "/listings.html",
    "/raiders", "/raiders.html",
    "/accounts", "/accounts.html",
    "/community", "/community.html",
    "/persuasion", "/persuasion.html",
    "/distribution", "/distribution.html",
    "/lanes", "/lanes.html",
    "/urgent", "/urgent.html",
  ],
};

const SECRET = process.env.KIT_SECRET;
const COOKIE = "pippo_kit";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

// scope -> which paths it may open
const GRANTS = {
  admin: ["/hub", "/marketing", "/amplify", "/raid", "/press", "/ops", "/plan", "/questions", "/presentation", "/pitches", "/call", "/onboarding", "/warroom", "/tiktok", "/telegram", "/instagram", "/stocktwits", "/calendar", "/listings", "/raiders", "/accounts", "/community", "/persuasion", "/distribution", "/lanes", "/urgent"],
  main:  ["/hub", "/marketing"],
  press: ["/hub", "/press"],
  comm:  ["/hub", "/amplify", "/raid", "/onboarding", "/warroom", "/tiktok", "/telegram", "/instagram", "/stocktwits", "/calendar", "/listings", "/accounts", "/community", "/distribution", "/lanes", "/urgent"],
};

// password env var -> scope it grants
function scopeForPassword(pw) {
  if (!pw) return null;
  const map = [
    [process.env.KIT_PW_ADMIN, "admin"],
    [process.env.KIT_PW_MAIN, "main"],
    [process.env.KIT_PW_PRESS, "press"],
    [process.env.KIT_PW_COMM, "comm"],
  ];
  for (const [expected, scope] of map) {
    if (expected && safeEqual(pw, expected)) return scope;
  }
  return null;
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

async function tokenScope(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [scope, exp, sig] = parts;
  if (!GRANTS[scope]) return null;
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

const NO_STORE = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow",
};

function loginPage(failed, note) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0B0908">
<meta name="robots" content="noindex, nofollow">
<title>$PIPPO - Campaign Kit</title>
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
    width:min(100%,388px);text-align:center;
    background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02));
    border:1px solid rgba(219,176,140,.22);border-radius:22px;
    padding:2.3rem 1.8rem 1.9rem;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 40px 80px -40px rgba(0,0,0,.95);
  }
  .avatar{
    width:64px;height:64px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 1.1rem;
    border:1px solid rgba(219,176,140,.35);box-shadow:0 10px 30px -14px rgba(219,176,140,.7);
  }
  .kicker{
    display:block;font-size:.62rem;font-weight:800;letter-spacing:.22em;
    text-transform:uppercase;color:#A99B89;margin-bottom:.55rem;
  }
  h1{font-size:1.4rem;font-weight:800;letter-spacing:-.035em;line-height:1.2}
  h1 em{font-style:normal;color:#DBB08C}
  p.sub{font-size:.84rem;line-height:1.6;color:#A99B89;margin:.6rem auto 1.5rem;max-width:31ch}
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
    margin-bottom:.9rem;font-size:.79rem;font-weight:700;color:#F0B5A0;
    background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.34);
    border-radius:10px;padding:.6rem .8rem;
  }
  .note{
    display:${note ? "block" : "none"};
    margin-bottom:.9rem;font-size:.79rem;font-weight:600;color:#E8C9A6;
    background:rgba(219,176,140,.1);border:1px solid rgba(219,176,140,.3);
    border-radius:10px;padding:.6rem .8rem;
  }
  .foot{margin-top:1.25rem;font-size:.67rem;letter-spacing:.03em;color:#6E6659}
  .foot a{color:#94897C;text-decoration:none;border-bottom:1px solid rgba(219,176,140,.24)}
  .foot a:hover{color:#DBB08C}
</style>
</head>
<body>
  <main class="box">
    <img class="avatar" src="/logo-pippo.jpg" alt="Pippo">
    <span class="kicker">Campaign Kit</span>
    <h1>$PIPPO <em>internal</em></h1>
    <p class="sub">Your password decides what you can see. One field, no username.</p>
    <div class="note">${note || ""}</div>
    <div class="err">Not a valid password.</div>
    <form method="POST" action="/login">
      <input type="password" name="password" placeholder="Password" autocomplete="current-password"
             autofocus required aria-label="Password">
      <button type="submit">Enter</button>
    </form>
    <p class="foot"><a href="/">&#8592; pippothedog.vercel.app</a></p>
  </main>
</body>
</html>`;
}

export default async function middleware(request) {
  const path = new URL(request.url).pathname.replace(/\.html$/, "") || "/";

  if (!SECRET) {
    return new Response("Gate not configured.", {
      status: 503,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }

  // ---- login form submitted ----
  if (path === "/login" && request.method === "POST") {
    let supplied = "";
    try {
      supplied = String((await request.formData()).get("password") || "");
    } catch (_) {
      supplied = "";
    }
    const scope = scopeForPassword(supplied);
    if (scope) {
      const h = new Headers({ Location: "/hub", "Cache-Control": "no-store" });
      h.append("Set-Cookie",
        `${COOKIE}=${encodeURIComponent(await makeToken(scope))}; Path=/; ` +
        `Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`);
      h.append("Set-Cookie",
        `pippo_scope=${scope}; Path=/; Max-Age=${MAX_AGE}; Secure; SameSite=Lax`);
      return new Response(null, { status: 303, headers: h });
    }
    return new Response(loginPage(true, ""), { status: 401, headers: NO_STORE });
  }

  const scope = await tokenScope(readCookie(request, COOKIE));

  // ---- the login page itself ----
  if (path === "/login") {
    if (scope) {
      return new Response(null, { status: 303, headers: { Location: "/hub", "Cache-Control": "no-store" } });
    }
    return new Response(loginPage(false, ""), { status: 200, headers: NO_STORE });
  }

  // ---- everything else needs a scope that grants this path ----
  if (!scope) {
    return new Response(loginPage(false, ""), { status: 401, headers: NO_STORE });
  }
  if ((GRANTS[scope] || []).indexOf(path) === -1) {
    return new Response(
      loginPage(false, "Your access level does not include that page. Sign in with a different password."),
      { status: 403, headers: NO_STORE }
    );
  }

  // authorised - let the static file through
  return;
}
