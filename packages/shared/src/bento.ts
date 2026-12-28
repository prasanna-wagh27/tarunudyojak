export type Tile = "hero" | "wide" | "small" | "full";

const four: Tile[] = ["hero", "small", "small", "wide"];
const five: Tile[] = ["hero", "small", "small", "small", "small"];
const row: Tile[] = ["small", "small", "wide"];
const pair: Tile[] = ["wide", "wide"];

/** Tile sizes for n cards on a 4-column grid, chosen so that no row is left with a gap. */
export function bento(n: number): Tile[] {
  if (n <= 0) return [];
  if (n === 1) return ["full"];
  if (n === 2) return pair;
  if (n === 3) return ["hero", "wide", "wide"];
  if (n === 4) return four;
  if (n === 5) return five;
  if (n === 6) return [...four, ...pair];
  if (n === 7) return [...four, ...row];
  if (n === 8) return [...five, ...row];
  return [...four, ...row, ...bentoTail(n - 7)];
}

function bentoTail(n: number): Tile[] {
  if (n === 1) return ["full"];
  if (n === 2) return pair;
  if (n === 3) return row;
  return [...pair, ...(n > 2 ? bentoTail(n - 2) : [])];
}

export const tileArea: Record<Tile, number> = { hero: 4, wide: 2, small: 1, full: 4 };
