import { existsSync } from "node:fs";
import { join } from "node:path";
import { locales, startCost, surplus } from "@tarunudyojak/shared";
import { describe, expect, it } from "vitest";
import { budgets } from "../src/lib/budgets";
import { ideas, schemes } from "./index";

const publicDir = join(import.meta.dirname, "../public");
const known = new Set(schemes.map((s) => s.key));

describe("ideas", () => {
  it("have unique slugs", () => {
    expect(new Set(ideas.map((i) => i.slug)).size).toBe(ideas.length);
  });

  it("are all reachable from the budget slider", () => {
    expect(startCost(ideas.at(-1)!)).toBeLessThanOrEqual(budgets.at(-1)!);
    expect(startCost(ideas[0]!)).toBeLessThanOrEqual(budgets[0]!);
  });

  for (const idea of ideas) {
    it(`${idea.slug}: calculator, schemes and files are valid`, () => {
      const e = idea.earnings;
      expect(e.units).toBeLessThan(e.maxUnits);
      expect(surplus(e.units, e.price, e.unitCost, e.fixedCost)).toBeGreaterThan(0);
      for (const key of idea.schemes) expect(known).toContain(key);
      const files = [
        ...idea.photos.map((p) => p.src),
        ...idea.attachments.map((a) => a.href),
        ...locales.flatMap((l) => [
          `/ideas/${idea.slug}/project-report-${l}.pdf`,
          `/ideas/${idea.slug}/cost-sheet-${l}.csv`,
          `/og/${idea.slug}-${l}.png`,
        ]),
      ];
      for (const f of files) expect(existsSync(join(publicDir, f)), f).toBe(true);
    });
  }
});
