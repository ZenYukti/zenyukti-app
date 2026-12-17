/**
 * returns a same-origin path for post-login redirects.
 *
 * the `redirect` query param is user controlled, so absolute URLs,
 * protocol-relative values (`//example.com`), backslash variants (`/\example.com)
 * and non-http(s) schemes all collapse to "/" in this test.
 */


export function safeRedirect(
  raw: string | null | undefined,
  origin: string,
): string {
  if (!raw) return "/";

  try {
    const target = new URL(raw, origin);

    if (target.origin !== origin) return "/";
    if (target.protocol !== "http:" && target.protocol !== "https:") return "/";

    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return "/";
  }
}
