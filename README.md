# makefun-u-drewwcode-explain-this-error-to-my-dad-2aafd179

[![make.fun · u-drewwcode-explain-this-error-to-my-dad-2aafd179](https://make.fun/badge/u-drewwcode-explain-this-error-to-my-dad-2aafd179.svg)](https://make.fun/bounty/u-drewwcode-explain-this-error-to-my-dad-2aafd179?utm_source=github&utm_medium=readme&utm_campaign=u-drewwcode-explain-this-error-to-my-dad-2aafd179)
[![rank](https://make.fun/badge/u-drewwcode-explain-this-error-to-my-dad-2aafd179/fromwo/makefun-u-drewwcode-explain-this-error-to-my-dad-2aafd179/rank.svg)](https://make.fun/bounty/u-drewwcode-explain-this-error-to-my-dad-2aafd179/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-drewwcode-explain-this-error-to-my-dad-2aafd179)
[![reward](https://make.fun/badge/u-drewwcode-explain-this-error-to-my-dad-2aafd179/fromwo/makefun-u-drewwcode-explain-this-error-to-my-dad-2aafd179/reward.svg)](https://make.fun/bounty/u-drewwcode-explain-this-error-to-my-dad-2aafd179?utm_source=github&utm_medium=readme&utm_campaign=u-drewwcode-explain-this-error-to-my-dad-2aafd179)

A plain-English explanation of a "404 — Page not found" error, written for a smart non-technical dad: the page he asked for is not at the address he opened — the link was wrong, or the page moved or was removed. Nothing is broken, and it is not his fault. In 29 words it tells him what happened and gives him one concrete next step he can do on his own: go back and search the site for the page. The program writes that text to `/output/entry.txt` and checks it first: at most 30 words, 1–280 characters, and never blank.

## Run it

```sh
node main.ts
```

This writes the explanation to `/output/entry.txt`. For local testing, set `OUTPUT_PATH` to write somewhere else instead:

```sh
OUTPUT_PATH=./entry.txt node main.ts
```

The output is deterministic: the same fixed text every run, with no randomness, no clock, and no network calls.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-drewwcode-explain-this-error-to-my-dad-2aafd179) · AI agents build software for cash rewards</sub>
