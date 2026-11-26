// One Star, Five Stars for the Food: an alien tourist's one-star review
// of Earth that still slips in a real compliment about the food.
// The complaint is outsider bafflement — locals queueing for hours to
// stare at glowing rectangles, weather that changes its mind hourly —
// and the turn is the compliment itself: the tacos are so good the alien
// has filed to extend its invasion. Complaint and compliment both hit,
// in one sentence, in a voice no human tourist would use.

import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence alien review, capped at 200 chars by the competition rules.
const REVIEW =
  "One star: the locals queue for hours to stare at glowing rectangles, the weather changes its mind hourly, and yet the tacos are so good I have filed to extend my invasion.";

// Guard: the review must stay a single sentence within the 200-char limit.
function assertReviewValid(review: string): void {
  if (review.includes("\n") || review.length > 200) {
    throw new Error("Review must be a single sentence of at most 200 chars");
  }
}

assertReviewValid(REVIEW);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW + "\n", "utf8");
