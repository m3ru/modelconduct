# AI Lab Watch commitments redesign

This folder contains a standalone, high-fidelity prototype of the redesigned
Commitments page. It uses the information from the currently published page and
does not represent a factual update of the underlying research.

## Preview locally

From this directory, run:

```bash
python3 -m http.server 4173
```

Then open <http://127.0.0.1:4173>.

## Interaction model

- Seven large summary cards provide the entry points: six major companies and
  one combined “Other” collection.
- A compact right rail starts with six curated, opinionated commitment events.
  Selecting a company replaces it with that company’s own timeline.
- Opening a card displays one analysis panel below the directory. Opening a
  different card replaces that panel.
- Each section has a direct URL fragment, such as `#openai` or `#anthropic`.
- `[*]` references open on hover, keyboard focus, or tap.
- Escape first dismisses an open reference, then closes the analysis panel.

The prototype has no build step or JavaScript dependencies. Company marks are
loaded as small images from Google’s favicon service, so they require a network
connection to appear.
