# Notes for editing AISCwiki

## Layout

| Path | What it holds |
| --- | --- |
| `index.html` | Page shell: logo, sidebar, tabs, search |
| `css/style.css` | The IGAwiki skin, plus vote tables and edition styles |
| `js/core.js` | Loading, statistics worked out from the votes, shared building blocks |
| `js/pages/` | One file per group of articles |
| `js/chrome.js` | Addresses, contents box, tabs, navigation boxes, categories, sorting |
| `js/app.js` | Routing, search, start-up |
| `data/data.json` | Everything the wiki knows |
| `img/`, `flags/` | City pictures and flags |
| `tools/build.py` | Rebuilds `data.json` from the vote files |
| `tools/check.js` | Opens every page and reports problems |

Places, totals, records and most sentences are calculated from the votes. Do not type results into the page files.

## Adding an edition

1. In `tools/build.py`, find the edition in `ED` (or add it). Set `status` to `done` and fill in the colours, theme, picture, votes spreadsheet (`_x`) and edition sheet (`_s`).
2. Add any new country to `CODE`, and to `LEND` if it is a borrower. Copy its flag into `flags/`.
3. Add the next edition with `status='next'` if its host is known (leave `city` empty until it is chosen), and a line about the city to `CITY` in `js/pages/contest.js`. If a usual borrower counts as a full country in an edition, list it in that edition's `full`.
4. Run `python3 tools/build.py <folder with the edition files>`. It stops if a vote is not exactly 1 to 8, 10 and 12, if a country votes for itself, if totals differ from the sheet, or if two entries tie.
5. Run the page check below.

Ties are not handled yet. Decide on a tiebreak rule before adding an edition that has one.

## Adding artists and songs

Give the edition in `data/data.json` an `entries` object. The artist and song columns then appear by themselves, and `build.py` keeps them.

```json
"entries": {"Italy": {"artist": "Name", "song": "Title"}}
```

## Checking

Serve the folder with `python3 -m http.server 8000`, install `puppeteer-core`, then run `node tools/check.js`. It opens every page at desktop and phone width and lists script errors, missing files, broken links, blank values and sideways overflow. Set `CHROME` if Chrome is not at `/usr/bin/google-chrome`.
