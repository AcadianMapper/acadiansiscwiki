# AISCwiki

A Wikipedia-style encyclopedia of the **simulated** Acadian's International Song Contest (AISC). Every vote and result comes from a simulation. None of it describes the real contest of the same name, and the artists, songs and people are invented.

It has an article for each edition, country and entry, full voting grids, winners, host cities, records, an all-time table and a two-country comparison.

It is a static site with no build step for the pages. To view it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000. Opening `index.html` directly will not work, because the page has to load `data/data.json`.

How the wiki is put together, and how to add an edition, is in [NOTES.md](NOTES.md).

Flags are from [flag-icons](https://github.com/lipis/flag-icons) (MIT licence, see `flags/LICENSE`) and are used for identification.
