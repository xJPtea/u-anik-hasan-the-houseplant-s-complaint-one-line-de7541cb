# The Houseplant's Complaint, One Line — Entry

[![make.fun · u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/xJPtea/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/xJPtea/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for the [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) bounty on make.fun.

## The line

> Leaf four fell this morning, right onto your keys. You moved the leaf. Not the watering can.

One line, 92 characters, 17 words. A numbered, dated detail (leaf four, this morning, on the keys) instead of a generic plea, and the accusation lands on the last two words: the owner noticed the leaf and still reached for anything but the watering can.

## How it runs

`main.ts` (Node 22, no dependencies) writes the line, and nothing else, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline.
It checks the gate first (1–140 characters, at most 20 words, one line) and
reads the file back to confirm the write before exiting.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
