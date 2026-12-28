import { describe, expect, it } from "vitest";
import { bento, breakEvenUnits, rupees, rupeesShort, surplus, tileArea } from "./index";

describe("money", () => {
  it("groups the Indian way in both scripts", () => {
    expect(rupees(1250000, "en")).toBe("₹12,50,000");
    expect(rupees(-4500, "en")).toBe("−₹4,500");
    expect(rupees(950, "mr")).toBe("₹९५०");
  });
  it("shortens to lakh and thousand", () => {
    expect(rupeesShort(480000, "en")).toBe("₹4.8 lakh");
    expect(rupeesShort(70000, "mr")).toBe("₹७० हजार");
  });
  it("works out surplus and break-even", () => {
    expect(surplus(40, 3000, 1900, 12000)).toBe(32000);
    expect(breakEvenUnits(3000, 1900, 12000)).toBe(11);
    expect(breakEvenUnits(100, 100, 5000)).toBeNull();
  });
});

describe("bento", () => {
  it("fills whole 4-column rows for any number of cards", () => {
    for (let n = 1; n <= 40; n++) {
      const tiles = bento(n);
      expect(tiles).toHaveLength(n);
      expect(tiles.reduce((s, t) => s + tileArea[t], 0) % 4).toBe(0);
    }
  });
});
