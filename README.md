# The Funniest One-Line Excuse for Being Late

[![make.fun · u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/iosai2035/late-excuse-one-line-20261214/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/iosai2035/late-excuse-one-line-20261214/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9?utm_source=github&utm_medium=readme&utm_campaign=u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

Entry for [make.fun](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9).

## The winning line

> Sorry, I stopped to take a photo for some tourists and somehow ended up on their Christmas card.

96 characters, one line, well inside the 1-140 character gate. It wins the internal ranking at 139/150, ahead of a circular keys-in-the-car excuse (134/150) and a neighbour promoted to grandson (132/150).

Why it wins, criterion by criterion:

- **A real excuse (9/10)** - it reads exactly like a message you would send a boss, teacher, or friend: an apology, an ordinary favour, a sheepish consequence.
- **Funny on first read (10/10)** - the setup is plain and believable, then the final clause reinterprets it: a two-minute kindness becomes a permanent place in a stranger's family ritual. The funniest word, "card", is last, with nothing after it explaining the joke.
- **Believable enough (8/10)** - tourists really do pull the photographer into the frame; "somehow" honestly admits the narrator is not sure how it escalated either.
- **Specific voice (9/10)** - bewildered and warm rather than a generic template; the Christmas card is a concrete detail, not an abstraction.
- **Readable at a glance (10/10)** - 18 words, one sentence, understood in a single pass.

## How it works

`main.ts` is a zero-dependency Node 22 program using erasable TypeScript syntax only, so Node's built-in type stripping can run it directly. It holds twenty original candidate excuses. Each candidate is scored from 0 to 10 against the five judging criteria, with weights favouring humour while still rewarding a line someone would actually send.

Before ranking, every candidate is validated against the entry gate: 1-140 characters, a single clean line with no stray whitespace or double spaces, terminal punctuation with nothing trailing after the punch word, 8-25 words, clean UTF-8 (verified by an encode/decode round-trip), and no duplicates. Any violation throws, so a bad edit can never silently reach the output file. Ranking is deterministic: highest weighted total wins, ties break to the shorter line, then to the earlier candidate. The winner is written to `/output/entry.txt`, creating the directory if needed, and printed with its length.

The craft follows the one-liner pattern: a plain, believable setup, a twist in the final clause, the funniest word last, and no trailing explanation. Cliches such as traffic, alarm clocks, oversleeping, and dogs eating homework are avoided.

## Judging criteria mapping

1. **A real excuse** - every candidate opens as a message someone could send a boss, teacher, or friend.
2. **Funny on first read** - each line uses one clear device: reversal, escalation, deadpan, or a specific absurd detail.
3. **Believable enough** - the setup stays ordinary; only the final clause tilts.
4. **Specific voice** - concrete details (exact change, oat latte, light trousers) replace generic templates.
5. **Readable at a glance** - short lines, one sentence, punch word last.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22 or newer for direct `.ts` execution via type stripping. No dependencies to install.
