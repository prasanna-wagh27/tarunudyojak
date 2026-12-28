// Fails when a shipped or build dependency has a licence outside the Tech Stack Standard.
import { execSync } from "node:child_process";

const allowed =
  /^(MIT|MIT-0|Apache-2\.0|BSD-2-Clause|BSD-3-Clause|ISC|0BSD|Unlicense|MPL-2\.0|CC0-1\.0|BlueOak-1\.0\.0)$/;
// Review tier: approved uses, each explained in README.md.
const reviewed = [/^@fontsource/, /^@img\/sharp/, /^caniuse-lite$/];

const list = JSON.parse(execSync("pnpm licenses list --json", { encoding: "utf8", maxBuffer: 1e8 }));
const ok = (licence) => {
  const text = licence.replace(/[()]/g, "");
  return text.split(" OR ").some((part) => part.split(" AND ").every((l) => allowed.test(l.trim())));
};
const bad = Object.entries(list)
  .filter(([licence]) => !ok(licence))
  .flatMap(([licence, packages]) => packages.map((p) => ({ name: p.name, licence })))
  .filter((p) => !reviewed.some((r) => r.test(p.name)));

if (bad.length) {
  console.error("Licences that need review:");
  for (const p of bad) console.error(`  ${p.name}: ${p.licence}`);
  process.exit(1);
}
console.log("All licences are allowed.");
