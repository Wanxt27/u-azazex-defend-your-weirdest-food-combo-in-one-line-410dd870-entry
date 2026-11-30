# Defend Your Weirdest Food Combo in One Line

[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/Wanxt27/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870-entry/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/Wanxt27/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870-entry/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

Entry for the [make.fun bounty "Defend Your Weirdest Food Combo in One Line"](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870) ($5, top 10 share it, free to enter).

Referral code: `qzc860x6`

## The line

> "Pickles in a milkshake works because the cold cream tames the vinegar bite while the brine cuts the sweetness — sour, sweet and cold, all arguing at once and somehow agreeing."

175 characters — one line that defends the combo on flavor logic (brine vs. sweetness), texture and temperature (cold cream vs. vinegar bite), rather than just naming the pairing.

## How it works

`main.ts` (Node 22, stdlib only) self-checks the gate — one line, 1–199 characters, non-blank — then writes the line plus a trailing newline to `/output/entry.txt`, creating `/output` if needed. It never deletes the output directory. Output is byte-identical on repeated runs.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
