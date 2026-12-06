import { mkdirSync, writeFileSync } from "node:fs";

// The entry line for make.fun competition
// "What You'd Do With Your Last $100" (u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574).
// One line, 132 characters, saying exactly what the last $100 is spent on and why.
const line =
  "I'd spend my last $100 on a steak dinner for my mom, because she skipped meals so I wouldn't, and I never once thanked her properly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
