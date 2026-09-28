# Editing company records

Each company has two Markdown files. Edit a file, save it, and refresh the
page. There is no build command.

- The full records shown by default are in `content/full/`.
- The concise developer records are the company files directly in `content/`
  and can be viewed with `?record=current`.

## Concise record mapping

The mapping is deliberately small:

- `# Company name` becomes the large company heading.
- The first paragraph becomes the introduction below the heading.
- Each `## Heading` becomes one expandable commitment topic.
- `## Further reading` becomes a reading list below the commitment topics.
- `[visible link text](https://example.com/source)` becomes a normal link, a
  numbered inline citation, and an entry in the source drawer.
- `**text**` makes text bold, and backticks make `inline code`.
- Ordinary Markdown blockquotes (`> quoted text`) and bullet lists work.

## Full record mapping

The full-record files use the same links, lists, blockquotes, bold text, and
hover notes. Their structure is even more direct:

- `# Company name` becomes the large company heading.
- Ordinary paragraphs and lists appear in order in the long record.
- Each `## Heading` becomes a collapsed topic and everything below it is
  revealed on click. Readers can also expand or collapse all topics at once.
- For those collapsed rows, an optional `Date: YYYY-MM` line immediately below
  the heading becomes a visible date label and is not shown in the expanded text.
- An optional `Status: upheld`, `Status: unconfirmed`, or `Status: unfulfilled`
  line (directly above or below the date) sets the entry's status. It colors the
  entry's card and homepage square, names the status on the card, and counts
  toward the company's status totals. Leave it out for context entries that
  aren't assessed; they appear without a status. The definitions shown on hover
  are `statusInfo` near the top of `app.js`.
- Records without `##` headings appear as continuous text.
- `### Heading` creates a smaller heading within that section.

For Anthropic, OpenAI, Google, Meta, and xAI, full-record sections also populate the
company card grid and the small commitment tiles on the homepage automatically.
Text between the `# Company name` line and the first `##` heading becomes a
Summary card at the start of the grid. OpenAI and Anthropic retain empty Summary
cards as placeholders when that text has not been written yet.
Cards run newest first by `Date:`; entries without a date follow in Markdown order.

The Latest row on the homepage fills itself with the eight newest dated entries
from every record. An entry without a `Date:` line never appears there.

Each entry also has its own link, made from its heading: `## Model Spec` in
`openai.md` is `#openai/model-spec`. Renaming a heading changes its link.

In either kind of record, do not manually add citation numbers or edit the
source drawer. The site creates both from the links in the Markdown.

For example:

```markdown
## Responsible Scaling Policy v3

Date: 2026-02
Status: unconfirmed

The full entry begins here.
```

## Optional hover notes

Use a Markdown footnote when a short detail should appear behind a `[*]` hover:

```markdown
This statement needs a short qualification.[^example]

[^example]: **Qualification title**
  First line shown in the hover box.
  Second line shown in the hover box.
```

The definition can go at the bottom of the file. Its indented continuation
lines must begin with at least two spaces.

## Incident record

Edit `content/incidents.json` to update `/incidents/`; no build is needed.

- `id` is the permanent anchor, and `title` is the short card heading.
- `summary` retains the original brief's longer heading for editorial reference.
- `lab`, `model`, `occurred`, `disclosed`, `sources`, and optional `note` retain
  the record's evidence and caveats. Disclosure dates are stored but not displayed.
- `excerpt.text` contains source sentences copied verbatim, never an
  authored description. `excerpt.source` is the **one-based** index in `sources`.
  Add `excerpt.attribution` when the sentence quotes a person or organization.
  The displayed footnote links to that numbered source. Preserve source order;
  the first URL remains primary. There is no separate quotation or setting field.
- `organizations` contains normalized organization names for filtering. A joint
  incident matches either organization. Attributed OpenAI entries still match
  OpenAI, with the uncertainty retained in `lab` and `note`.
- `company_color` chooses the left strip: `openai`, `anthropic`, `google`, `meta`,
  `moonshot`, `alibaba`, `replit`, `mixed`, or `unclear`. The last two are grey.
- `occurred_sort` is an editorial ordering key, never an exact claimed date.
  Use the first date for ranges/repeated events; approximate periods start in
  January (H1/early year), June (summer), or October (late year). A “before”
  boundary uses the preceding day. Ties keep file order.
- `occurred_ranges` contains `{ "start": "YYYY-MM-DD", "end": "YYYY-MM-DD" }`
  intervals for filtering. Use `null` for an unknown start, and separate intervals
  for repeated events. Filters include overlapping periods, preserving uncertainty.
  Keep `occurred` as the human-readable wording from the source.

The card title is the disclosure control. Expanded cards show the sourced
subtitle, lab, model, occurrence date, caveat, and all source links. On desktop,
the right list scrolls independently; the left column can scroll on shorter screens.
On phones the page scrolls normally.

Editorial checks, September 27, 2026: BOCSAR remains omitted. The CNN government
report is available through KESQ syndication. ROME's paper is arXiv:2512.24873.
ABC distinguishes the Medicare breach from the AIHW activity, correcting the
original brief's suggestion that they were the same incident. The user-image
sentence is retained verbatim from the supplied brief with its BleepingComputer
attribution; that URL could not be independently retrieved. Other replacement
excerpts were checked against the linked source text. Short sentences can cover
one aspect of an incident; the source link provides the fuller account.

### Charts

The page currently has no filters; both charts count the complete incident list.
Each record counts once, using its first occurrence range, including records with
repeated occurrences. The occurrence histogram counts a record only if its range
fits within one calendar quarter (Jan–Mar, Apr–Jun, Jul–Sep, or Oct–Dec). Labels
use Q1–Q4 and a two-digit year.
`disclosed_range` stores the first public disclosure date or interval, independently
of internal discovery and subsequent updates. Delay is the interval from first
occurrence to disclosure; an entry is plotted only when the entire interval fits
within a single bin and is nonnegative. Other entries are counted as uncertain.
Bins use 30-day months and a 365-day year; these counts describe this curated record,
not all incidents or the frequency of underlying model behavior.

`source_labels` optionally maps a source URL to a descriptive reading label.
When changing source order, remap `excerpt.source` to preserve its citation.
Hugging Face starts with METR/Redwood, then OpenAI's retrospective; technical
records and Swarm Traces follow. Additional primary investigations and platform
responses are linked where they add evidence or important attribution limits.

Chart logic checks: `node --test incidents/metrics.test.mjs`.
