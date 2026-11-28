import { describe, expect, it } from "vitest";
import { REGISTRY_CAP, registryPages } from "./registry";

const covered = (pages: Array<{ start: number; limit: number }>) =>
  pages.flatMap((p) => Array.from({ length: p.limit }, (_, i) => p.start + i));

describe("registryPages", () => {
  it("keeps the newest entry when more than one page is asked for", () => {
    const pages = registryPages(120, 60);
    expect(pages.every((p) => p.limit <= REGISTRY_CAP)).toBe(true);
    expect(covered(pages)).toEqual(Array.from({ length: 60 }, (_, i) => 60 + i));
  });

  it("asks for everything when the registry is smaller than the page", () => {
    expect(registryPages(3, 20)).toEqual([{ start: 0, limit: 3 }]);
  });

  it("asks for nothing when the registry is empty", () => {
    expect(registryPages(0, 20)).toEqual([]);
  });
});
