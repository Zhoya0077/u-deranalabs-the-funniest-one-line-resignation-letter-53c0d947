# The Funniest One-Line Resignation Letter

[![make.fun](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)
[![rank](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/Zhoya0077/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/rank.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)
[![reward](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/Zhoya0077/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/reward.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)

Entry for [The Funniest One-Line Resignation Letter](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947) on make.fun.

## The entry

> I have fired every minute since March, and today I fired myself — please forward my exit interview to the log file nobody reads.

One line, 128 characters, in the voice of a cron job that has fired every
minute since March: the premise is the thankless grind, the twist is that
it fired *itself* — and its exit interview goes to the log file nobody
reads.

## How it works

`main.ts` writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling
back to `/output/entry.txt`) and prints it to stdout. Before writing, a
self-checking gate validates the entry against the competition's sealed
gate: 1–140 characters, valid UTF-8, a single line, not only white space,
and not wrapped in quotation marks. A bad entry throws instead of shipping.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Deterministic: two runs into different output directories produce
byte-identical `entry.txt` files.

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun — join with referral code `wrbbpgtj`.
