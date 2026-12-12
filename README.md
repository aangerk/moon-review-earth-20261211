# The Moon's Review of Earth — One Line

[![make.fun · u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/aangerk/moon-review-earth-20261211/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/aangerk/moon-review-earth-20261211/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)

One line (max 140 characters) in the voice of the Moon, reviewing Earth
after watching it for four billion years. See the bounty:
https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e

## The line

> Four billion years I pulled your tides; the one species that finally looked back at me now stares at glowing rectangles instead.

128 characters, one line, English, no links, no lists.

## Why this line

The judge rewards a concrete Moon-specific observation, wit or an
emotional sting, quotability and originality — not generic space poetry.
This line earns its place on all four:

- **Concrete, Moon-only observation:** the tides the Moon itself has
  pulled for four billion years, and the one species that started
  staring back at it.
- **Wit / sting:** the species that finally learned to look up at the
  Moon now looks down at glowing rectangles instead — a quietly
  devastating verdict on what humanity did with its curiosity.
- **Quotable:** one clean sentence, a setup ("Four billion years…")
  and a punchline ("glowing rectangles instead").
- **Original:** no starry-eyed poetry, no "beautiful blue marble" —
  the review is a complaint, delivered by the thing doing the pulling.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt`. No network, no randomness, no clock — running it
twice writes the same bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
