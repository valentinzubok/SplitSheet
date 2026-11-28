import { describe, expect, it, vi } from "vitest";
import { chainAddress } from "./address";
import { getCredit } from "./contracts";

const seen: unknown[][] = [];
vi.mock("./genlayer", () => ({
  readContract: vi.fn(async (_address: string, fn: string, args: unknown[]) => {
    seen.push([fn, args]);
    return "5";
  }),
  writeAndWait: vi.fn(),
  parseJson: vi.fn(),
}));

// An address exactly as a Studio Dev contract returned it on 2026-11-28.
const ON_CHAIN = "0xc1dFE7F2b62eB9240BE3d3E7B23b2294cdDeba02";

describe("credit lookup", () => {
  it("turns a wallet's lowercase address into the form the chain stores", () => {
    expect(chainAddress(ON_CHAIN.toLowerCase())).toBe(ON_CHAIN);
  });

  it("asks get_credit for that form", async () => {
    expect(await getCredit(ON_CHAIN.toLowerCase())).toBe(BigInt(5));
    expect(seen.at(-1)).toEqual(["get_credit", [ON_CHAIN]]);
  });
});
