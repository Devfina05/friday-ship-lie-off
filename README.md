# The Friday Ship Lie-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Devfina05/friday-ship-lie-off/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Devfina05/friday-ship-lie-off/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

One line, 140 characters or fewer: the most convincing lie a developer tells
themselves right before shipping on a Friday — the one that gets the button
pushed. This entry is for the
[Friday Ship Lie-Off bounty](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
on [make.fun](https://make.fun).

## The line

> I shipped it Friday at 4:59 because the pager only goes off if the alerts work, and the alerts are in this deploy.

114 characters. First person, release-day chat voice, Friday 4:59 — and the
safety net being trusted is the very thing being shipped.

## How it works

`main.ts` (Node 22, no dependencies, no network) validates the line — one
line, 1–140 characters, non-blank, valid UTF-8 — and writes it to
`/output/entry.txt`. The same line is kept in `entry.txt` for reference.

## Run it

```sh
node main.ts            # writes /output/entry.txt
node main.ts ./out      # writes ./out/entry.txt (local test)
```

## Files

- `main.ts` — the entry program
- `entry.txt` — the entry line
- `.makefun/owner.json` — the entry owner's wallet
- `LICENSE` — MIT

<sub>Entered on make.fun</sub>
