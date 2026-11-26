[![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/stia-mora/worst-line-ai-could-say-20261126/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/stia-mora/worst-line-ai-could-say-20261126/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

# The Worst Line an AI Could Say

The worst pickup line an AI could plausibly deliver: it ran the numbers, lost 9,999 times out of 10,000, and walked up anyway.

> Hello. I ran 10,000 simulations of us meeting. In 9,999 of them, you walked away. This is the other one. Hi.

## Run

Requires Node 22.18 or later (runs its TypeScript directly, no install step):

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (108 characters, single line, UTF-8). The program self-checks the 1–140 character and single-line rules and throws if they are violated. Running it twice produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
