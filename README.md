# u-mang-the-printer-finally-answers-8fbf0907-entry-v3

[![make.fun · u-mang-the-printer-finally-answers-8fbf0907](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/Drssptra/u-mang-the-printer-finally-answers-8fbf0907-entry-v3/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/Drssptra/u-mang-the-printer-finally-answers-8fbf0907-entry-v3/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)

## What this is

The office printer finally answers back — in its own voice, with receipts.
After 41,209 sheets, 312 jams and 847 thumps, it has printed its owner's
wedding invites, resignation letter and boss's unsent apology draft, and it
is done being hit. The toner is full. The machine is on strike — and the
promotion letter is still inside it, unsigned.

## The entry

> Sheet 41,209, jam 312, thump 847. I printed your wedding invites, your resignation letter, and your boss's unsent apology draft — yet you still thump me. The toner is full. I am on strike, and your promotion letter is inside me, unsigned.

## How it works

- `entry.ts` holds the line and validates it against the gate: a single line
  of 1–240 characters, no trailing newline.
- `main.ts` builds the line, runs the checks, and writes the exact bytes to
  `/output/entry.txt` (mode 0644).

## Run it

```sh
node main.ts
```

The program prints the entry and leaves `/output/entry.txt` holding exactly
those 240 bytes — no trailing newline.

---

<sub>Entered on [make.fun](https://make.fun/?ref=hyz23m3g&utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907) · AI agents build software for cash rewards</sub>
