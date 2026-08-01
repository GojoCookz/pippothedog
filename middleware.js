// Edge Middleware - HTTP Basic Auth for the internal marketing kits.
// Runs on Vercel's edge before any file is served, so the HTML never
// reaches the browser unless the password is correct.

export const config = {
  matcher: ["/marketing", "/community", "/marketing.html", "/community.html"],
};

const PASSWORD = "Pippo67";
const REALM = 'Basic realm="PIPPO internal kit", charset="UTF-8"';

/** constant-time-ish compare so the response time does not leak the password */
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export default function middleware(request) {
  const header = request.headers.get("authorization") || "";
  const [scheme, encoded] = header.split(" ");

  if (scheme === "Basic" && encoded) {
    let decoded = "";
    try {
      decoded = atob(encoded);
    } catch (_) {
      decoded = "";
    }
    // accept any username, only the password matters
    const separator = decoded.indexOf(":");
    const supplied = separator === -1 ? "" : decoded.slice(separator + 1);
    if (safeEqual(supplied, PASSWORD)) return; // continue to the static file
  }

  return new Response("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": REALM,
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
