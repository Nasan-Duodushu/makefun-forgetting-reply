import { mkdirSync, writeFileSync } from "node:fs";

// The reply existed. It just got filed under groceries.
const excuseParts = {
  where: "I drafted my reply in the notes app during a meeting",
  turn: "then promoted it to a grocery list",
  landing: "and came home with oat milk and no memory of owing you an answer",
};

const excuse = `${excuseParts.where}, ${excuseParts.turn} ${excuseParts.landing}.`;

if (excuse.length > 200 || excuse.includes("\n")) {
  throw new Error(`excuse out of bounds: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`${excuse.length} chars: ${excuse}`);
