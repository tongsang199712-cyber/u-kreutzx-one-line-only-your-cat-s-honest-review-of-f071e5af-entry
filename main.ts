// Your Cat's Honest Review of You
//
// The joke: the cat writes a one-star review of its human like a
// disgruntled customer rating a hotel — the food service is late,
// every door is shut, its bed is the human's laptop now — and then
// the twist undercuts the whole complaint: the 3am zoomies get a
// curfew, the review is one star, and yet it would purr again.
// The cat is furious about everything and would never trade its
// human. That contradiction is the review — it covers all four
// brief beats in one breath (food, doors, laptop, 3am zoomies)
// and lands on a twist instead of the usual empty-bowl material.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE: string =
  "Food late, doors shut, laptop stolen as my bed — and my 3am zoomies get a curfew? One star. Would purr again.";

function main(): void {
  // Length gate: the entry line must be 1-120 characters.
  if (LINE.length < 1 || LINE.length > 120) {
    throw new Error(`Line length ${LINE.length} is outside the 1-120 gate`);
  }

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== LINE) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  console.log(`Verified: ${readBack.length} characters`);
  console.log(readBack);
}

main();
