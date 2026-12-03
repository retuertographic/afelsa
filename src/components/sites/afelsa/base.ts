/**
 * Base path the site is served from ("" locally, "/afelsa" on GitHub Pages).
 * next/image and plain <a> tags do not add next.config's basePath, so local URLs go through these helpers.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => (path.startsWith("/") && !path.startsWith("//") ? BASE + path : path);

/** Prefixes root-relative href/src attributes inside extracted HTML. */
export const htmlWithBase = (html: string) => (BASE ? html.replace(/\b(href|src)="\/(?!\/)/g, `$1="${BASE}/`) : html);
