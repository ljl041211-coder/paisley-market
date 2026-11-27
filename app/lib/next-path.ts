/**
 * The page address to return to after signing in. When the browser moves
 * between pages without a full reload, React Router asks the server for
 * "/admin.data" (plus a _routes parameter) instead of "/admin"; those are data
 * addresses, not pages, so they are turned back into the page address here.
 */
export function pagePath(url: URL): string {
  const pathname = url.pathname.replace(/\.data$/, "").replace(/^\/_root$/, "/") || "/";
  const params = new URLSearchParams(url.search);
  params.delete("_routes");
  const search = params.toString();
  return search ? `${pathname}?${search}` : pathname;
}

/** Only allow redirects back into the admin area after signing in. */
export function safeNext(next: string | null): string {
  if (!next) return "/admin";
  const path = pagePath(new URL(next, "http://localhost"));
  return path.startsWith("/admin") && !path.startsWith("/admin/login") ? path : "/admin";
}
