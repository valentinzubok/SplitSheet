/** The contract returns at most this many registry entries per call, whatever is asked for. */
export const REGISTRY_CAP = 50;

/**
 * The calls that cover the newest `count` of `total` entries, oldest first. One big request
 * would be cut to 50 from its start, which drops exactly the newest entries.
 */
export function registryPages(total: number, count: number): Array<{ start: number; limit: number }> {
  const want = Math.max(0, Math.min(count, total));
  const pages: Array<{ start: number; limit: number }> = [];
  for (let start = total - want; start < total; start += REGISTRY_CAP) {
    pages.push({ start, limit: Math.min(REGISTRY_CAP, total - start) });
  }
  return pages;
}
