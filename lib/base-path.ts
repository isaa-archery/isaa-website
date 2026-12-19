/**
 * Path prefix for the GitHub Pages project URL (<org>.github.io/<repo>/), set by the
 * deploy workflow from actions/configure-pages. Empty once student.archery.ie is connected,
 * and empty locally.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/**
 * Prefixes a file in public/ with the base path. next/link adds it to page links by
 * itself; plain <a href> and next/image (unoptimized) do not.
 */
export const asset = (path: string): string => `${BASE_PATH}${path}`;
