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
| `data/data.json` | Editions, votes and countries |
| `data/people.json` | Artists, songs, presenters and country teams |
| `img/`, `flags/` | City pictures and flags |
| `tools/build.py` | Rebuilds `data.json` from the vote files |
| `tools/check.js` | Opens every page and reports problems |

Places, totals, records and most sentences are calculated from the votes. Do not type results into the page files.

## Adding an edition

1. In `tools/build.py`, find the edition in `ED` (or add it). Set `status` to `done` and fill in the colours, theme, picture, votes spreadsheet (`_x`) and edition sheet (`_s`). If there are vote spreadsheets for the semi-finals, list them in order in `_sx`, and their pages show the full votes.
2. Add any new country to `CODE`, and to `LEND` if it is a borrower. Copy its flag into `flags/`.
3. Add the next edition with `status='next'` if its host is known (leave `city` empty until it is chosen), and a line about the city to `CITY` in `js/pages/contest.js`. If a usual borrower counts as a full country in an edition, list it in that edition's `full`. If a borrower's lenders change for an edition, put the new ones in that edition's `lend`. If none of a borrower's lenders took part, list the borrower in that edition's `alone`. If an entry that went out in a semi-final was let back into the final, name it in that edition's `golden`. If one jury's points counted double, name it in `double` (the votes file has the doubled points). If the top two of the Pocket Song Contest went straight to the final, list them in `pocket` in that order. If two finalists got married before the final, name them in `wedding`. The Rest of the World and the Robot jury are read from the votes file as extra voters; the Robot jury has no televote.
4. Run `python3 tools/build.py <folder with the edition files>`. It stops if a vote is not exactly 1 to 8, 10 and 12, if a country votes for itself, if totals differ from the sheet, or if the places do not follow total points and then televote points.
5. Add the new entries, and a team for each new country, to `data/people.json`.
6. Run the page check below.

Entries level on points are ordered by televote points, as in Edition 4. The build stops if both are equal, unless the entries have no points at all.

In `data.json`, `countries` is everyone who took part, `voters` is who voted in the final if that was not everyone, and `order` is the final in result order. An edition with semi-finals also has `semis`: the draw, the extra voters, and each entry's jury and televote totals. `build.py` reads these from the edition sheet, using the headings in the Edition 4 or Edition 9 one. A semi-final with full votes also has `juryv` and `telev`. The Rest of the World can be a voter in a final, but it is never listed as a country. `run` is the final's running order, read from a "Running order" list in the sheet if there is one.

## When the scoreboard and the votes file differ

The wiki uses the scoreboard. Put the difference in jury points in the edition's `fix` in `tools/build.py`, and a note appears wherever the votes are shown. Edition 6 has one: 12 points between France and French Polynesia. Remove it when the corrected votes file arrives.

## Artists, songs and people

These are all in `data/people.json`, with one line per entry. The pages read it directly, so you can edit it on GitHub without running anything.

- `entries`: for each edition number and country, the `artist`, `song`, `language` and `writers`. `english` is the title's meaning, if the song is not in English.
- `countries`: each country's `head` of delegation, `commentator` and jury `spokesperson`.
- `presenters`: who presented each edition.

Follow these rules, then run `python3 tools/check_people.py`, which reports most breaches:

- **New artists by default.** Returning is rare: about one or two artists in an edition, and nobody more than twice. Spell a returning artist's name the same way, and the wiki lists them as returning.
- **Mix the kinds of name.** Roughly six in ten are a first name and surname, three in ten are groups or duos, and the rest are single names or stage names. Double surnames are the exception.
- **Use surnames people in that country really have**, not ones made from its towns, rivers or mountains. The same goes for country teams and presenters.
- **Songs should sound like real contest entries**, not descriptions of the country. Mix love songs with characters, family, objects, one-word titles and jokes. Do not keep returning to one idea, such as a last dance, one more night, an ex calling, or a phone. No title is used twice.
- **Vary the writers.** One to five per song. Many singers do not write their own song, and some professional songwriters work for several countries.
- Do not use the name of a real singer.

`build.py` says which entries and countries are missing from the file. Everyone in it is invented.

## Checking

Serve the folder with `python3 -m http.server 8000`, install `puppeteer-core`, then run `node tools/check.js`. It opens every page at desktop and phone width and lists script errors, missing files, broken links, blank values and sideways overflow. Set `CHROME` if Chrome is not at `/usr/bin/google-chrome`.
