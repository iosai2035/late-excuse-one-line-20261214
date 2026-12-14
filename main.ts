// The Funniest One-Line Excuse for Being Late
// Twenty original excuses compete on the five judging criteria.
// The deterministic winner is written to /output/entry.txt.
// Node 22+, no dependencies, erasable TypeScript syntax only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Candidate {
  line: string;
  device: string;
  // real excuse, funny first read, believable, specific voice, readable
  scores: [number, number, number, number, number];
  note: string;
}

const CRITERIA: string[] = [
  "a real excuse someone would actually send",
  "funny on first read, warm or dry",
  "believable enough to accept",
  "a specific voice, not a generic template",
  "readable at a glance",
];

// Funny leads, but a line nobody would send cannot win on jokes alone.
const WEIGHTS: number[] = [3, 5, 3, 2, 2];
const MAX_SCORE: number = WEIGHTS.reduce((a, b) => a + b, 0) * 10;
const OUTPUT_PATH: string = "/output/entry.txt";

const CANDIDATES: Candidate[] = [
  {
    line: "Sorry, my keys were in yesterday's coat, in the car, which was exactly why I needed the keys.",
    device: "circular callback",
    scores: [10, 8, 10, 8, 9],
    note: "Dry logic loop; the repeated final word closes the trap.",
  },
  {
    line: "Sorry, I stopped to take a photo for some tourists and somehow ended up on their Christmas card.",
    device: "warm escalation",
    scores: [9, 10, 8, 9, 10],
    note: "Revision pass: raised on re-read. The favour is utterly ordinary, " +
      "'somehow' carries the bewildered voice, and 'card' lands last - a " +
      "two-minute kindness with a permanent, posted consequence. Believable " +
      "enough because tourists really do pull the photographer into frame.",
  },
  {
    line: "Sorry, I helped my neighbour carry her shopping upstairs and somehow got promoted to grandson.",
    device: "warm escalation",
    scores: [9, 9, 8, 9, 9],
    note: "A kind deed quietly becomes a family appointment.",
  },
  {
    line: "Sorry, a pigeon got into the station cafe and I was, for some reason, appointed negotiator.",
    device: "deadpan appointment",
    scores: [7, 9, 6, 9, 9],
    note: "The unexplained promotion is the joke; believability pays for it.",
  },
  {
    line: "Sorry, our bus waited for a runner who turned out to be running away from the bus.",
    device: "reversal",
    scores: [9, 8, 9, 7, 10],
    note: "Plain setup, final word reverses the whole scene.",
  },
  {
    line: "Sorry, I got stuck behind a learner driver doing a three-point turn that became a nine-point turn.",
    device: "specific escalation",
    scores: [9, 8, 10, 8, 8],
    note: "Fresh angle on delay: arithmetic, not traffic.",
  },
  {
    line: "Sorry, my presentation was still printing its forty-seventh copy of page one.",
    device: "workplace specificity",
    scores: [9, 8, 9, 8, 9],
    note: "Anyone who has met an office printer believes this instantly.",
  },
  {
    line: "Sorry, I was held up by a wedding party taking photos on the only bridge, and now I am in three of them.",
    device: "warm intrusion",
    scores: [8, 9, 7, 9, 8],
    note: "The precise count makes the accidental cameo feel reported, not invented.",
  },
  {
    line: "Sorry, my umbrella turned inside out and I spent five minutes wrestling a very small, angry parachute.",
    device: "visual metaphor",
    scores: [9, 8, 9, 8, 8],
    note: "Believable weather, absurd opponent, punch noun last.",
  },
  {
    line: "Sorry, I queued behind someone paying for two hundred scratch cards with exact change and a system.",
    device: "specific detail",
    scores: [8, 8, 8, 9, 8],
    note: "'And a system' implies a whole personality in three words.",
  },
  {
    line: "Sorry, my neighbour locked himself out in his slippers, so I spent ten minutes being his ladder.",
    device: "benign violation",
    scores: [8, 9, 7, 9, 9],
    note: "Vivid and kind; the slippers do quiet comic work.",
  },
  {
    line: "Sorry, my phone sent me to the other branch, where they were very welcoming and completely wrong.",
    device: "deadpan contrast",
    scores: [9, 7, 9, 8, 9],
    note: "Modern, plausible, and the last two words reframe the welcome.",
  },
  {
    line: "Sorry, a toddler in the lift pressed every button, then looked at me like I had done it.",
    device: "blame reversal",
    scores: [9, 8, 9, 7, 10],
    note: "The silent accusation is funnier than the buttons.",
  },
  {
    line: "Sorry, I stopped to help a man fold a map and we both ended up less sure where we were.",
    device: "shared defeat",
    scores: [8, 7, 8, 8, 9],
    note: "Warm and dry, though the twist arrives gently.",
  },
  {
    line: "Sorry, my bike chain came off, I fixed it, and now I have one clean hand and one mechanic.",
    device: "visual punchline",
    scores: [9, 8, 9, 8, 9],
    note: "Self-deprecating image with the odd noun saved for last.",
  },
  {
    line: "Sorry, the cafe called a name so close to mine that I briefly accepted a stranger's oat latte and identity.",
    device: "identity slip",
    scores: [8, 8, 8, 9, 7],
    note: "Two acceptances, second one impossible; a touch long.",
  },
  {
    line: "Sorry, I took the stairs for my health and met every floor's opinion on the way up.",
    device: "personification",
    scores: [7, 7, 7, 8, 9],
    note: "Neat, but more aphorism than excuse someone would send.",
  },
  {
    line: "Sorry, a family of ducks crossed the road, then crossed back to check they had locked the pond.",
    device: "callback motive",
    scores: [7, 8, 6, 8, 9],
    note: "Cute and human, slightly too storybook to send a boss.",
  },
  {
    line: "Sorry, I helped carry a sofa up two flights and got adopted by the family moving in.",
    device: "warm escalation",
    scores: [8, 8, 7, 8, 9],
    note: "Kindness with consequences; close cousin of the grandson line.",
  },
  {
    line: "Sorry, I left on time, then sat on a wet bench in light trousers and had to restart the morning.",
    device: "self-deprecation",
    scores: [9, 7, 9, 8, 8],
    note: "Painfully believable; 'restart' is neat but not a detonation.",
  },
];

function weightedTotal(candidate: Candidate): number {
  return candidate.scores.reduce(
    (sum: number, score: number, index: number) => sum + score * WEIGHTS[index],
    0,
  );
}

function characterCount(line: string): number {
  return [...line].length;
}

function validate(candidate: Candidate): void {
  const length: number = characterCount(candidate.line);
  if (length < 1 || length > 140) {
    throw new Error(`Candidate is ${length} characters, outside 1-140: ${candidate.line}`);
  }
  if (/[\r\n]/.test(candidate.line) || candidate.line !== candidate.line.trim()) {
    throw new Error(`Candidate is not one clean line: ${candidate.line}`);
  }
  // Revision pass: glance-readability guards. No double spaces, and the
  // line must end on terminal punctuation so the punch word sits last
  // with nothing trailing after it to explain the joke.
  if (/ {2}/.test(candidate.line) || !/[.!?]$/.test(candidate.line)) {
    throw new Error(`Candidate has double spaces or no final punctuation: ${candidate.line}`);
  }
  const words: number = candidate.line.split(" ").length;
  if (words < 8 || words > 25) {
    throw new Error(`Candidate is ${words} words, outside the 8-25 one-liner range: ${candidate.line}`);
  }
  // UTF-8 round-trip: encoding then decoding must reproduce the line exactly.
  const roundTrip: string = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(candidate.line),
  );
  if (roundTrip !== candidate.line) {
    throw new Error(`Candidate is not clean UTF-8: ${candidate.line}`);
  }
  if (candidate.scores.length !== WEIGHTS.length) {
    throw new Error(`Candidate needs ${WEIGHTS.length} scores: ${candidate.line}`);
  }
  for (const score of candidate.scores) {
    if (!Number.isInteger(score) || score < 0 || score > 10) {
      throw new Error(`Score outside 0-10: ${score} in ${candidate.line}`);
    }
  }
}

function main(): void {
  const seen: Set<string> = new Set<string>();
  for (const candidate of CANDIDATES) {
    validate(candidate);
    if (seen.has(candidate.line)) {
      throw new Error(`Duplicate candidate: ${candidate.line}`);
    }
    seen.add(candidate.line);
  }

  // Highest weighted total wins; ties break to the shorter line,
  // then to the earlier candidate, so every run is identical.
  const ranked = CANDIDATES.map((candidate, index) => ({
    ...candidate,
    index,
    length: characterCount(candidate.line),
    total: weightedTotal(candidate),
  })).sort(
    (a, b) => b.total - a.total || a.length - b.length || a.index - b.index,
  );

  const winner = ranked[0];

  console.log("The Funniest One-Line Excuse for Being Late - ranking");
  CRITERIA.forEach((criterion: string, index: number) => {
    console.log(`  criterion ${index + 1} (weight ${WEIGHTS[index]}): ${criterion}`);
  });
  console.log(`Maximum score: ${MAX_SCORE}\n`);
  ranked.forEach((candidate, rank: number) => {
    console.log(
      `${String(rank + 1).padStart(2)}. [${candidate.total}/${MAX_SCORE}] ` +
        `(${candidate.length} chars, ${candidate.device}) ${candidate.line}`,
    );
    console.log(`    scores ${candidate.scores.join("/")}; ${candidate.note}`);
  });

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${winner.line}\n`, "utf8");

  console.log(`\nWinner (${winner.total}/${MAX_SCORE}, ${winner.length} characters):`);
  console.log(winner.line);
  console.log(`Written to ${OUTPUT_PATH}`);
}

main();
