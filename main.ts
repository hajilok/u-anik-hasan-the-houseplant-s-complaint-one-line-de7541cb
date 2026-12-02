import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Day seven: even the fungus gnats moved out. Their note cited conditions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
