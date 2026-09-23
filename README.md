# AI safety commitments

A standalone reference site for AI companies’ public commitments on safety and
extreme risks. The collection builds on AI Lab Watch’s research and includes
subsequent additions. Records cover different periods; the site does not assign
a single review date to the collection.

## Preview locally

```bash
python3 -m http.server 4173
```

Open <http://127.0.0.1:4173/>. There is no build step or JavaScript dependency.
The site needs HTTP to fetch the Markdown records.

## Design and navigation

A slim masthead (site name and section links) sits above every view; for now
Commitments is its only section. The homepage opens with the title, then the
Latest row (the newest dated entries across all records, built automatically),
then the directory beside the large right-aligned description. Each assessed
company row shows one square per commitment, sorted by status, with the counts
in words; a legend above the rows names each status and gives its definition
on hover. Companies
not yet assessed show the description of their record from `index.html`.
Status is shown in words as well as color everywhere it appears. Warm neutrals
and plum links keep the attention on the information, with company colors
confined to the identifying marks.

Records open as ordinary scrolling pages beside a named company index. On
smaller screens, the index becomes a horizontal company switcher. Each Markdown
`##` heading becomes a disclosure, with an expand/collapse-all control. Records
without these headings appear as continuous text. Long headings wrap, and dates
remain visible while a topic is closed.

- Company links have stable fragments, such as `#anthropic` and `#openai`.
- Each commitment has its own link, such as `#openai/model-spec`. Opening a
  commitment puts that link in the address bar, and Back closes it. Its dialog
  lists only that commitment's sources and can copy a citation for it.
- On assessed records, the status counts under the company name filter the
  cards.
- Browser Back and Forward work between the directory and company records.
- The back control and Escape return to the directory and restore focus.
- Numbered citations open a deduplicated list of original sources.
- Citation-copy and permanent-link tools appear below each record.
- `[*]` notes open on hover, keyboard focus, or tap.
- Printing opens all topics temporarily, then restores the reading state.
- A failed record request displays a retry message; selecting it again retries.

## Edit company content

Anthropic and OpenAI records display as a three-column card grid on wide screens,
with fewer columns on smaller screens. Cards read left to right, newest first. Each card shows its heading and the full
first sentence of its first paragraph. The plus button expands the text before
the Specific Commitments heading (or all body text when that heading is absent),
and the expanded card takes the full row.
Each card also shows its date and status. The expanded card's See more
button opens the complete section in a dialog;
Further reading stays below the grid. Card text comes directly from
the Markdown records.

The public records are in `content/full/`. A concise development view is
available with `?record=current`, for example `?record=current#anthropic`, and
loads the company files directly in `content/`. It also displays a timeline.

Edit the relevant Markdown file, save, and refresh the browser.
[content/README.md](content/README.md) documents the formatting convention.
Directory descriptions live in `index.html`; keep these aligned with the
contents of the public records when the research changes.

## Saved copy

The homepage subtitle, shown right-aligned beside the directory and kept here so
the wording survives layout changes:

> **We collect AI companies' commitments relevant to AI safety and extreme risks.**
> Safety policies, governance promises, and shared industry commitments included.

## Local assets

The supplied Helvetica Neue Regular and Bold faces are served from
`assets/fonts/`. The older Thin face is retained but is not loaded. Font
licensing information is included alongside the files.

Company marks are stored in `assets/logos/`, downloaded from Google’s favicon
service for anthropic.com, openai.com, deepmind.google, microsoft.com, meta.com,
and x.ai. They identify the companies covered and do not imply endorsement.
The site’s bracket mark is an SVG in `assets/favicon.svg`. All visual assets
load locally; no third-party requests are needed to render the site.
