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

For Anthropic and OpenAI, full-record sections also populate the company card
grid and the small commitment tiles on the homepage automatically. Text between
the `# Company name` line and the first `##` heading becomes a Summary card at
the start of the grid; without such text, no Summary card appears. The featured
homepage carousel is curated separately in `index.html`. Its cards open the
matching Markdown section by title; an abbreviated display title needs a
`data-snapshot-section` attribute with the exact `##` heading. Carousel order
does not affect which section opens.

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
