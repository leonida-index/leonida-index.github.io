# Leonida Index

Unofficial GTA 6 fan site (cheats, PC/Online release trackers). Goal: grow daily unique visitors.
Live at https://leonida-index.github.io (repo `leonida-index/leonida-index.github.io`, deployed by
GitHub Actions on every push to `main`).

## Build

- `node build.mjs` builds `dist/`. No dependencies.
- Data lives in `src/data/*.json`; pages are functions in `src/pages/*.mjs` that return
  `{ path, title, description, body, schema, updated }`; `src/lib.mjs` has the layout and helpers.
- Register new pages in `build.mjs`. The sitemap is generated from that list.
- The build validates cheat data (61 cheats, unique ids and codes) and exits non-zero on errors.

## Accuracy rules

- Never invent game facts. Every code, date or claim needs a published source.
- A cheat is `verified` only if PC Gamer and at least one other guide list the same code.
- News timeline entries need a source link. Estimates must be labelled as estimates.
- Update `lastChecked` in the data file whenever you re-check it.

## Daily routine ("do better, we need more visits")

1. Pull yesterday's numbers from GoatCounter (see analytics below) and report them.
2. Re-check PC / Online release news and cheat code confirmations; update data and `lastChecked`.
3. Ship one or two improvements, biggest expected traffic first, e.g. new pages for high-volume
   GTA 6 queries that competitors answer badly. Keep each page useful on a phone.
4. Build, commit, push. Confirm the Actions deploy succeeded.

## Analytics

GoatCounter site code is set in `site.config.mjs` (`goatcounter`). The API token is not in the repo;
it is stored outside the project at `%USERPROFILE%\.leonida-index\goatcounter-token`.
