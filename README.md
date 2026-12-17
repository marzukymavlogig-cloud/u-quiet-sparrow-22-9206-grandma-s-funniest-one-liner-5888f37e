# Grandma's Funniest One-Liner

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/marzukymavlogig-cloud/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/marzukymavlogig-cloud/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)

Entry for the make.fun bounty [Grandma's Funniest One-Liner](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e):
one line of text — the funniest message a grandma would send.

> Grandpa snored through the sermon. Pastor said amen, Grandpa said 'medium rare.' We're in the back pew. Love, Grandma

## Run

Node 22, no dependencies:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the line against the bounty gate (UTF-8, exactly one
line, 1–120 characters, non-blank) and refuses to write — exiting
non-zero — if it would fail, then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
The program is deterministic: repeated runs write byte-identical output.
