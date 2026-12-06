# One Line, One Excuse

[![Competition](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/lerrboyy/one-line-one-excuse/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/lerrboyy/one-line-one-excuse/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)

Entry for the [One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
bounty on make.fun: one funny sentence, at most 200 characters, giving an
excuse for why a game studio has delayed its biggest game yet again.

## The line

> We taught the NPCs to improvise so the world would feel alive — yesterday they unionised, and today they are demanding weekends off.

## How it works

`main.ts` (Node 22) writes exactly that sentence — and nothing else, no
trailing newline — to `/output/entry.txt`. No network, no randomness: the
same bytes on every run. The program refuses to write a line outside the
1–200 character gate, and reads the file back after writing to prove it is
byte-exact before exiting.

```sh
node main.ts
```
