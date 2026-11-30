// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe to /output/entry.txt.
// Deterministic: no network, no randomness, no timestamps.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe = `1 kg High-Protein Donuts: 24 pillowy rings

Mix 1000 g high-protein flour, 11 g instant yeast (1 tbsp), 120 g sugar (8 tbsp) and 12 g salt (2 tsp). Add 4 eggs (200 g), 400 ml warm milk and 100 g butter. Knead 12 minutes until smooth and elastic; rest 10 minutes so the strong gluten relaxes. Total dough: 1843 g, 60% hydration.

Proof 60 minutes at about 28C until doubled. Punch down, divide into 24 pieces of about 77 g, shape rings and poke a hole in each. Proof 30 minutes until puffy.

Fry at 170-175C for 90 seconds per side until deep golden and crisp outside, cloud-soft inside. Drain on a wire rack.

Glazes: Vanilla Sugar: 150 g icing sugar, 3 tbsp milk, vanilla. Chocolate: 150 g melted dark chocolate, 1 tbsp butter.

Tips: keep oil at 170-175C and never crowd the pan, so donuts stay crisp, not greasy. Press risen dough: slow spring-back means ready to fry, for a full rise. Never add extra flour while kneading; sticky is normal, and cool on a rack to stay soft.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");

// Post-write validation: read the entry back and assert it is intact.
const written = readFileSync("/output/entry.txt", "utf8");
const length = [...written].length;
if (length < 1 || length > 1000) {
  console.error(`entry.txt length ${length} is outside the 1-1000 character limit`);
  process.exit(1);
}
if (written.trim().length === 0) {
  console.error("entry.txt is blank or whitespace-only");
  process.exit(1);
}
