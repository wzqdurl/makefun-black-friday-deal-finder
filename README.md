# Black Friday, Checked.

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/wzqdurl/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/wzqdurl/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**Black Friday, Checked.** — a deal finder with 24 real Black Friday deals from Amazon,
Best Buy, Walmart and Target, every price checked by hand on Friday 27 November 2026,
with an honest verdict on each one.

Built for make.fun's ["Build the best real Black Friday deal finder"](https://make.fun/bounty/black-friday-deal-finder-01) bounty.

## What it does

- **24 verified deals** across TVs, laptops & tablets, audio, gaming, phones & wearables,
  home & kitchen, smart home and toys — each with store link, sale price, usual price,
  discount, dollars saved, check time and the source that confirmed it.
- **Honest verdicts**: "Lowest ever" (only where a named source says so), "Deep cut" (50%+),
  "Solid deal" (25–49%), "Fair deal" (10–24%) and "Modest cut" (under 10% — said plainly).
- **Working search, filters and sort**: by category, store and minimum discount; sort by best
  verdict, biggest discount, biggest saving, or lowest/highest price.
- **Per-deal pages** (`#/deal/<id>`) with the full check — price, source, and what to watch
  for — plus related deals in the same category.
- **No network, no build step**: static files under `app/`, system fonts only, works offline
  on desktop and phone.

## Run it

```sh
node serve.ts          # serves app/ on http://localhost:8080
```

## Build the entry

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` into `out/` and writes `out/dossier.json`. Run it
twice and the output is byte-for-byte identical.

## How the prices were checked

Every price was verified on Friday 27 November 2026, Black Friday itself — either on the
store's own product page (Best Buy, Target, Walmart) or in a named deals source that names
the store (The Shortcut, CNN Underscored, PopSci, 9to5Toys, The Espresso Report). If a
price could not be verified, the deal was left out. Prices move fast on Black Friday, so
the site tells you to re-check the store link before buying.

## License

MIT — see [LICENSE](LICENSE).
