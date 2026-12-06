import { describe, expect, it } from "vitest";
import {
  costRange,
  familySummary,
  comparisonGaps,
  baseSpecs,
  alternativeSpecs,
  saathiReply,
} from "@/lib/homepilot";
describe("FutureProof illustrative calculations", () => {
  it("starts at the ₹600000 quotation", () =>
    expect(costRange([])).toEqual({ min: 600000, max: 600000 }));
  it.each([
    ["electrical", 615000, 625000],
    ["site", 610000, 620000],
    ["materials", 620000, 635000],
    ["civil", 615000, 630000],
  ])("adds the %s range", (id, min, max) => expect(costRange([String(id)])).toEqual({ min, max }));
  it("sums all expenses deterministically", () =>
    expect(costRange(["electrical", "site", "materials", "civil"])).toEqual({
      min: 660000,
      max: 710000,
    }));
  it("does not count duplicates or unknown expenses", () =>
    expect(costRange(["electrical", "electrical", "unknown"])).toEqual({
      min: 615000,
      max: 625000,
    }));
});
describe("Consensus", () => {
  it("marks priorities selected by two family members as shared", () =>
    expect(familySummary({ You: ["Budget"], Spouse: ["Budget", "Storage"] })).toEqual({
      shared: [{ name: "Budget", count: 2 }],
      discussion: [{ name: "Storage", count: 1 }],
    }));
  it("keeps a single-member preference for discussion", () =>
    expect(familySummary({ Mother: ["Maintenance"] })).toEqual({
      shared: [],
      discussion: [{ name: "Maintenance", count: 1 }],
    }));
});
describe("Quotation comparison", () => {
  it("surfaces all six sample differences without choosing a provider", () =>
    expect(comparisonGaps(alternativeSpecs)).toHaveLength(6));
  it("detects missing details", () =>
    expect(comparisonGaps(["", ...baseSpecs.slice(1)])[0]).toContain("written details"));
  it("has no specification gaps for equivalent inputs", () =>
    expect(comparisonGaps(baseSpecs)).toEqual([]));
});
describe("Local Saathi", () => {
  it("responds in Hindi to naturally typed Hindi", () =>
    expect(saathiReply("मेरा बजट क्या होगा?", "English")).toContain("बजट"));
  it("responds in Hinglish to naturally typed Hinglish", () =>
    expect(saathiReply("mera budget kya hai", "English")).toContain("Pehle"));
  it("answers booking neutrally with a policy disclaimer", () =>
    expect(saathiReply("Should I book?", "English")).toContain("does not represent"));
  it("identifies the fallback, not live AI", () =>
    expect(saathiReply("Hi", "English")).toContain("not live AI"));
});
