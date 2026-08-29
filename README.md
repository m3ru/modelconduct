# AI Lab Watch commitments redesign

This folder contains a standalone, high-fidelity prototype of the redesigned
Commitments page. The card inventories reflect current public frontier-safety
materials, while the company analysis preserves the September 2025 AI Lab Watch
record rather than presenting it as newly updated research.

## Preview locally

From this directory, run:

```bash
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173>.

## Edit company content

Both record views come from Markdown. The concise formatted records are the
company files in `content/`, and the archival records shown by the `Full record`
switch are in `content/full/`. Edit the relevant file, save it, and refresh the
browser; there is no build command. `content/README.md` documents the small
formatting convention.

In short, the `#` heading is the company name, the first paragraph is its
introduction, and every `##` heading becomes a commitment card. Ordinary
Markdown links automatically become both inline citations and entries in the
source drawer. The `Full record` files preserve the September 2025 copy but are
now editable in exactly the same way.

## Interaction model

- Seven large summary cards provide the entry points: six major companies and
  one combined “Other” collection.
- A compact right rail starts with six curated, opinionated commitment events.
  Selecting a company replaces it with that company’s own timeline.
- Opening a card replaces the directory with a dedicated record view. The
  other companies become a compact logo rail beside the record; selecting a
  logo swaps records, and closing the record restores the directory.
- As a disclosure-layout prototype, the concise Anthropic and OpenAI records
  show one collapsed row per commitment; selecting a row reveals its Markdown
  content without animation.
- The Anthropic and OpenAI `Full record` views use the same disclosure layout:
  each `##` heading in `content/full/` becomes one collapsed row.
- The small `Dev` switch in the top-right changes between the formatted current
  view and a `Full record` view containing Zach's complete original commentary,
  links, and footnotes for the selected company.
- Full-record mode is shareable with `?record=full`, such as
  `?record=full#anthropic`.
- Each section has a direct URL fragment, such as `#openai` or `#anthropic`.
- Each open record ends with a collapsed, deduplicated source list. Numbered
  inline citations reveal the matching source; citation and permanent-link
  tools sit alongside the source count.
- `[*]` references open on hover, keyboard focus, or tap.
- Escape first dismisses an open reference, then closes the analysis panel.

The prototype has no build step or JavaScript dependencies. It must be served
over HTTP so the browser can load the Markdown files. Company marks are loaded
as small images from Google’s favicon service, so they require a network
connection to appear.

## Typeface asset

Body copy uses `assets/fonts/HelveticaNeue-Regular.woff2`, supplied for this
project, and headings use the checked-in Bold face. The older Thin asset remains
available but is no longer loaded.
