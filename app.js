const cards = [...document.querySelectorAll(".company-card")];
const analysisShell = document.querySelector("#company-analysis");
const analysisContent = analysisShell.querySelector(".analysis-shell__content");
const closeButton = analysisShell.querySelector(".analysis-close");
const companyRail = document.querySelector(".company-rail");
const companyRailList = companyRail.querySelector(".company-rail__list");
const timelinePanel = document.querySelector(".timeline-panel");
const timelineList = timelinePanel.querySelector(".timeline-list");

let activeCompany = null;
let fullRecordMode = new URLSearchParams(location.search).get("record") !== "current";
let recordRequest = 0;
let directoryScroll = 0;
const loadStatus = document.querySelector(".load-status");

const markdownRecordCache = new Map();
const sentenceSegmenter = new Intl.Segmenter("en", { granularity: "sentence" });
const gridCompanies = new Set(["anthropic", "openai", "google", "meta", "xai"]);
const summaryPlaceholderCompanies = new Set(["anthropic", "openai"]);
const disclosureCompanies = new Set(cards.map((card) => card.dataset.company));

const accentColors = {
  anthropic: "var(--anthropic)",
  google: "var(--google)",
  openai: "var(--openai)",
  meta: "var(--meta)",
  xai: "var(--xai)",
  other: "var(--other)",
};

// Draft definitions, shown wherever a status is named. Edit freely.
const statusInfo = {
  upheld: {
    label: "Upheld",
    definition: "Public evidence shows the company has done what it said.",
  },
  unconfirmed: {
    label: "Unconfirmed",
    definition: "There isn’t enough public evidence to tell whether the company has kept this commitment.",
  },
  unfulfilled: {
    label: "Unfulfilled",
    definition: "The company has clearly not kept this commitment, or has quietly withdrawn it.",
  },
};
const statusOrder = Object.keys(statusInfo);
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatRecordDate(value) {
  const [year, month] = value.split("-");
  return month ? `${monthNames[Number(month) - 1]} ${year}` : year;
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/[\s-]+/g, "-");
}

function companyName(company) {
  return cards.find((card) => card.dataset.company === company)
    ?.querySelector(".company-card__name").textContent.trim() || company;
}

function describeCommitment(meta, { company, date, status }) {
  const parts = [company, date && formatRecordDate(date)].filter(Boolean);
  meta.replaceChildren(parts.join(" · "));
  if (statusInfo[status]) {
    const label = document.createElement("strong");
    label.textContent = statusInfo[status].label;
    meta.append(parts.length ? " · " : "", label);
  }
}

// A status name with its swatch and, on hover or focus, its definition.
function statusKey(status, { scope, text = statusInfo[status].label, control = "span" }) {
  const key = document.createElement("span");
  const trigger = document.createElement(control);
  const swatch = document.createElement("span");
  const tooltip = document.createElement("span");

  key.className = `status-key status-key--${status}`;
  trigger.className = "status-key__trigger";
  if (control === "button") trigger.type = "button";
  else trigger.tabIndex = 0;
  swatch.className = `status-swatch status-swatch--${status}`;
  swatch.setAttribute("aria-hidden", "true");
  tooltip.className = "status-key__tooltip";
  tooltip.id = `status-${scope}-${status}`;
  tooltip.setAttribute("role", "tooltip");
  tooltip.textContent = statusInfo[status].definition;
  trigger.setAttribute("aria-describedby", tooltip.id);
  trigger.append(swatch, text);

  key.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !key.classList.contains("status-key--dismissed")) {
      key.classList.add("status-key--dismissed");
      event.stopPropagation();
    }
  });
  for (const event of ["pointerenter", "focusin"]) {
    key.addEventListener(event, () => key.classList.remove("status-key--dismissed"));
  }
  key.append(trigger, tooltip);
  return key;
}

const railHomeItem = document.createElement("li");
const railHomeLink = document.createElement("a");

railHomeItem.className = "company-rail__home";
railHomeLink.className = "company-rail__link company-rail__link--home";
railHomeLink.href = "#companies";
railHomeLink.dataset.label = "All companies";
railHomeLink.setAttribute("aria-label", "Back to all companies");
railHomeLink.innerHTML = '<svg class="company-rail__home-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3.5" y="3.5" width="7.6" height="7.6" rx="1.5"/><rect x="12.9" y="3.5" width="7.6" height="7.6" rx="1.5"/><rect x="3.5" y="12.9" width="7.6" height="7.6" rx="1.5"/><rect x="12.9" y="12.9" width="7.6" height="7.6" rx="1.5"/></svg>';
railHomeLink.addEventListener("click", (event) => {
  event.preventDefault();
  closeCompany();
});
railHomeItem.append(railHomeLink);
companyRailList.append(railHomeItem);

const companyRailItems = cards.map((card) => {
  const company = card.dataset.company;
  const companyName = card.querySelector(".company-card__name").textContent.trim();
  const item = document.createElement("li");
  const link = document.createElement("a");
  const logo = card.querySelector(".company-logo");

  link.className = "company-rail__link";
  link.href = `#${company}`;
  link.dataset.railCompany = company;
  link.dataset.label = companyName;
  link.setAttribute("aria-label", `Open ${companyName}`);
  link.setAttribute("aria-controls", "company-analysis");
  link.style.setProperty("--rail-accent", accentColors[company]);

  if (logo) {
    const railLogo = logo.cloneNode(true);
    railLogo.className = "company-rail__logo";
    railLogo.removeAttribute("width");
    railLogo.removeAttribute("height");
    link.append(railLogo);
  } else {
    const collectionMark = document.createElement("span");
    collectionMark.className = "company-rail__mark";
    collectionMark.textContent = "+";
    collectionMark.setAttribute("aria-hidden", "true");
    link.append(collectionMark);
  }

  const label = document.createElement("span");
  label.textContent = companyName;
  link.append(label);

  link.addEventListener("click", (event) => {
    event.preventDefault();
    openCompany(company);
  });
  item.append(link);
  companyRailList.append(item);
  return { company, item, link };
});

function setRailActive(company) {
  companyRailItems.forEach((railItem) => {
    const isActive = railItem.company === company;
    railItem.item.hidden = false;
    railItem.link.classList.toggle("company-rail__link--active", isActive);
    if (isActive) railItem.link.setAttribute("aria-current", "true");
    else railItem.link.removeAttribute("aria-current");
  });
}

function showCompanyRail(company) {
  document.body.classList.add("has-active-company");
  companyRail.hidden = false;
  setRailActive(company);
}

function hideCompanyRail() {
  document.body.classList.remove("has-active-company");
  companyRail.hidden = true;
  setRailActive(null);
}

const timelineSources = {
  "White House commitments": "https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/07/Ensuring-Safe-Secure-and-Trustworthy-AI.pdf",
  "Seoul commitments": "https://www.gov.uk/government/publications/frontier-ai-safety-commitments-ai-seoul-summit-2024/frontier-ai-safety-commitments-ai-seoul-summit-2024",
  "OpenAI dissolves Superalignment": "https://www.bloomberg.com/news/articles/2024-05-17/openai-dissolves-key-safety-team-after-chief-scientist-ilya-sutskever-exit",
  "Google drops explicit harm and weapons limits": "https://www.washingtonpost.com/technology/2025/02/04/google-ai-policies-weapons-harm/",
  "OpenAI removes independent audits": "https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf#page=15",
  "xAI violates its new framework": "https://www.lesswrong.com/posts/hQyrTDuTXpqkxrnoH/xai-s-new-safety-framework-is-dreadful?commentId=GBoZggRFbjXN98ugq",
  "Trust established in company structure": "https://www.anthropic.com/news/the-long-term-benefit-trust",
  "Long-Term Benefit Trust announced": "https://www.anthropic.com/news/the-long-term-benefit-trust",
  "Claude 3 advances the public frontier": "https://www.lesswrong.com/posts/JbE7KynwshwkXPJAJ/anthropic-release-claude-3-claims-greater-than-gpt-4",
  "Trust reaches majority appointment power": "https://www.anthropic.com/news/the-long-term-benefit-trust",
  "Trust appointments continue": "https://www.anthropic.com/news/the-long-term-benefit-trust",
  "Google AI Principles": "https://web.archive.org/web/20250131081922/https://ai.google/responsibility/principles/",
  "Frontier Safety Framework": "https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/updating-the-frontier-safety-framework/Frontier%20Safety%20Framework%202.0.pdf",
  "Earlier principles still public": "https://web.archive.org/web/20250131081922/https://ai.google/responsibility/principles/",
  "AI Principles revised": "https://www.washingtonpost.com/technology/2025/02/04/google-ai-policies-weapons-harm/",
  "Independent audits promised": "https://openai.com/index/planning-for-agi-and-beyond/",
  "Superalignment compute commitment": "https://openai.com/index/introducing-superalignment/",
  "Preparedness Framework": "https://cdn.openai.com/openai-preparedness-framework-beta.pdf",
  "Superalignment team dissolved": "https://www.bloomberg.com/news/articles/2024-05-17/openai-dissolves-key-safety-team-after-chief-scientist-ilya-sutskever-exit",
  "Audit provision removed": "https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf#page=15",
  "AI Safety Summit policy overview": "https://transparency.meta.com/en-gb/policies/ai-safety-policies-for-safety-summit/",
  "Advanced AI Scaling Framework v2": "https://ai.meta.com/static-resource/Meta_Advanced-AI-Scaling-Framework-v2",
  "Independent board review announced": "https://about.fb.com/news/2026/08/the-future-is-for-everyone/",
  "Evaluation containment strengthened": "https://research.meta.ai/blog/addressing-third-party-testing-misconfiguration-muse-spark-1-1",
  "Draft risk framework": "https://data.x.ai/2025.02.20-RMF-Draft.pdf",
  "Publication deadline passes": "https://data.x.ai/2025.02.20-RMF-Draft.pdf",
  "System prompts promised": "https://github.com/xai-org/grok-prompts/",
  "Framework published": "https://www.lesswrong.com/posts/hQyrTDuTXpqkxrnoH/xai-s-new-safety-framework-is-dreadful",
  "Government evaluation agreement": "https://www.reuters.com/legal/litigation/microsoft-xai-google-will-share-ai-models-with-us-govt-security-reviews-2026-05-05/",
  "Framework revised and protections removed": "https://media.x.ai/v1/website/xai-frontier-artificial-intelligence-framework-30-june-2026-99c40684.pdf",
  "Biological safeguards announced": "https://x.ai/news/biosafety-at-the-frontier",
  "Research priorities letter": "https://futureoflife.org/open-letter/ai-open-letter/",
  "Asilomar AI Principles": "https://futureoflife.org/open-letter/ai-principles/",
  "UK AI Safety Summit": "https://www.gov.uk/government/publications/ai-safety-summit-2023-chairs-statement-safety-testing-2-november/safety-testing-chairs-statement-of-session-outcomes-2-november-2023",
};

const timelineData = {
  overview: {
    events: [
      {
        date: "2023-07",
        label: "July 2023",
        title: "White House commitments",
        summary: "Seven leading companies make the first prominent shared promises on testing, reporting, security, and research.",
      },
      {
        date: "2024-05",
        label: "May 2024",
        title: "Seoul commitments",
        summary: "Sixteen companies promise frontier safety frameworks—a meaningful new baseline, even if the bar remains limited.",
      },
      {
        date: "2024-05",
        label: "May 2024",
        title: "OpenAI dissolves Superalignment",
        summary: "The team closes less than a year after OpenAI’s headline commitment of secured compute to superintelligence alignment.",
      },
      {
        date: "2025-02",
        label: "February 2025",
        title: "Google drops explicit harm and weapons limits",
        summary: "A concrete public boundary disappears from Google’s AI Principles as its defense work expands.",
      },
      {
        date: "2025-04",
        label: "April 2025",
        title: "OpenAI removes independent audits",
        summary: "The Preparedness Framework loses its audit requirement, and the changelog does not call out the removal.",
      },
      {
        date: "2025-08",
        label: "August 2025",
        title: "xAI violates its new framework",
        summary: "xAI publishes an already-delayed risk policy and deploys a model that violates it in the same week.",
      },
    ],
  },
  anthropic: {
    events: [
      {
        date: "2023-03",
        label: "March 2023",
        title: "Trust established in company structure",
        summary: "Anthropic amends its certificate of incorporation to add the Long-Term Benefit Trust.",
      },
      {
        date: "2023-09",
        label: "September 2023",
        title: "Long-Term Benefit Trust announced",
        summary: "The Trust receives its first power to select a company board member.",
      },
      {
        date: "2024-03",
        label: "March 2024",
        title: "Claude 3 advances the public frontier",
        summary: "The release prompts questions about an alleged earlier commitment not to advance the frontier.",
      },
      {
        date: "2024-11",
        label: "November 2024",
        title: "Trust reaches majority appointment power",
        summary: "Its authority expands to choosing three board members, though important details remain unclear.",
      },
      {
        date: "2025-06",
        label: "June 2025",
        title: "Trust appointments continue",
        summary: "The published record shows four of five trustees and two of three board seats filled.",
      },
    ],
  },
  google: {
    events: [
      {
        date: "2018",
        label: "2018",
        title: "Google AI Principles",
        summary: "Google publishes limits concerning harmful applications and weapons.",
      },
      {
        date: "2024",
        label: "2024",
        title: "Frontier Safety Framework",
        summary: "Google DeepMind formalizes capability thresholds and associated safety plans.",
      },
      {
        date: "2025-01",
        label: "January 2025",
        title: "Earlier principles still public",
        summary: "The archived policy retains explicit restrictions on harmful and weapons applications.",
      },
      {
        date: "2025-02",
        label: "February 2025",
        title: "AI Principles revised",
        summary: "Google removes the earlier explicit language on harm and weapons.",
      },
    ],
  },
  openai: {
    events: [
      {
        date: "2023-02",
        label: "February 2023",
        title: "Independent audits promised",
        summary: "OpenAI says frontier efforts should submit to audits before releasing new systems.",
      },
      {
        date: "2023-07",
        label: "July 2023",
        title: "Superalignment compute commitment",
        summary: "OpenAI pledges 20% of compute secured to date to its superintelligence alignment effort.",
      },
      {
        date: "2023-12",
        label: "December 2023",
        title: "Preparedness Framework",
        summary: "The framework says evaluations and mitigations will receive independent third-party audits.",
      },
      {
        date: "2024-05",
        label: "May 2024",
        title: "Superalignment team dissolved",
        summary: "The team closes after reported denials of its requests for compute.",
      },
      {
        date: "2025-04",
        label: "April 2025",
        title: "Audit provision removed",
        summary: "The new framework drops independent audits without noting the change in its changelog.",
      },
    ],
  },
  meta: {
    events: [
      {
        date: "2023-07",
        label: "July 2023",
        title: "White House commitments",
        summary: "Meta joins the shared voluntary commitments on model safety and security.",
      },
      {
        date: "2023-11",
        label: "November 2023",
        title: "AI Safety Summit policy overview",
        summary: "Meta publishes an overview of its safety policies for the UK summit.",
      },
      {
        date: "2026-04",
        label: "April 2026",
        title: "Advanced AI Scaling Framework v2",
        summary: "Meta adds risk gates, public reporting, protected reporting channels, and loss-of-control safeguards, while weakening its earlier stop rule.",
      },
      {
        date: "2026-08",
        label: "August 2026",
        title: "Independent board review announced",
        summary: "Meta says independent directors will approve model-release safety criteria and review whether releases followed them.",
      },
      {
        date: "2026-08",
        label: "August 2026",
        title: "Evaluation containment strengthened",
        summary: "After a cyber evaluation reached real systems, Meta promises independent verification of test-environment isolation.",
      },
    ],
  },
  xai: {
    events: [
      {
        date: "2025-02",
        label: "February 2025",
        title: "Draft risk framework",
        summary: "xAI publishes a draft and promises an updated policy within three months.",
      },
      {
        date: "2025-05",
        label: "May 2025",
        title: "Publication deadline passes",
        summary: "The promised three-month deadline arrives without the final framework.",
      },
      {
        date: "2025",
        label: "2025",
        title: "System prompts promised",
        summary: "After public prompt failures, xAI begins publishing Grok prompts on GitHub.",
      },
      {
        date: "2025-08",
        label: "August 2025",
        title: "Framework published",
        summary: "The final policy appears six months after the draft; a model has already violated it.",
      },
      {
        date: "2026-05",
        label: "May 2026",
        title: "Government evaluation agreement",
        summary: "xAI says US government evaluators will receive predeployment access, but the signed agreement is not public.",
      },
      {
        date: "2026-06",
        label: "June 2026",
        title: "Framework revised and protections removed",
        summary: "xAI adds an annual acceptable-risk assessment while removing numerical criteria and explicit whistleblower protections from the public framework.",
      },
      {
        date: "2026-09",
        label: "September 2026",
        title: "Biological safeguards announced",
        summary: "xAI describes pre-release biological testing, training and runtime controls, and broader future external evaluation.",
      },
    ],
  },
  other: {
    events: [
      {
        date: "2015",
        label: "2015",
        title: "Research priorities letter",
        summary: "Company leaders sign an early open letter on robust and beneficial AI.",
      },
      {
        date: "2017",
        label: "2017",
        title: "Asilomar AI Principles",
        summary: "Researchers and company leaders endorse shared principles for beneficial AI.",
      },
      {
        date: "2023-07",
        label: "July 2023",
        title: "White House commitments",
        summary: "The first group of leading companies signs the US voluntary commitments.",
      },
      {
        date: "2023-11",
        label: "November 2023",
        title: "UK AI Safety Summit",
        summary: "Governments and companies publish statements about frontier AI testing and policy.",
      },
      {
        date: "2024-05",
        label: "May 2024",
        title: "Seoul commitments",
        summary: "Sixteen companies pledge to publish frontier safety frameworks.",
      },
    ],
  },
};

function extractMarkdownNotes(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const contentLines = [];
  const notes = new Map();

  for (let index = 0; index < lines.length; index += 1) {
    const definition = lines[index].match(/^\[\^([\w-]+)\]:\s*(.*)$/);
    if (!definition) {
      contentLines.push(lines[index]);
      continue;
    }

    const noteLines = [definition[2]];
    while (index + 1 < lines.length && /^\s{2,}\S/.test(lines[index + 1])) {
      index += 1;
      noteLines.push(lines[index].trim());
    }
    notes.set(definition[1], noteLines);
  }

  return { lines: contentLines, notes };
}

function markdownReference(noteId, noteLines) {
  const reference = document.createElement("span");
  const trigger = document.createElement("button");
  const popover = document.createElement("span");
  const titleText = noteLines?.[0]?.replace(/^\*\*(.+)\*\*$/, "$1") || "Note";

  reference.className = "ref";
  trigger.className = "ref__trigger";
  trigger.type = "button";
  trigger.textContent = "[*]";
  trigger.setAttribute("aria-label", `Show ${titleText}`);
  trigger.setAttribute("aria-expanded", "false");
  popover.className = "ref__popover";
  popover.setAttribute("role", "tooltip");

  if (!noteLines?.length) {
    const missing = document.createElement("span");
    missing.textContent = `Missing note: ${noteId}`;
    popover.append(missing);
  } else {
    noteLines.forEach((line, index) => {
      const row = document.createElement(index === 0 ? "strong" : "span");
      appendMarkdownInline(row, index === 0 ? titleText : line, new Map());
      popover.append(row);
    });
  }

  reference.append(trigger, popover);
  return reference;
}

function appendMarkdownInline(container, text, notes) {
  const tokenPattern = /\[\^([\w-]+)\]|\[([^\]]+)\]\(([^)]+)\)|\*\*\*([^*]+)\*\*\*|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;
  let cursor = 0;
  let match;

  while ((match = tokenPattern.exec(text))) {
    if (match.index > cursor) container.append(text.slice(cursor, match.index));

    if (match[1]) {
      container.append(markdownReference(match[1], notes.get(match[1])));
    } else if (match[2]) {
      const link = document.createElement("a");
      link.href = match[3].trim();
      appendMarkdownInline(link, match[2], notes);
      container.append(link);
    } else if (match[4]) {
      const strong = document.createElement("strong");
      const emphasis = document.createElement("em");
      appendMarkdownInline(emphasis, match[4], notes);
      strong.append(emphasis);
      container.append(strong);
    } else if (match[5]) {
      const strong = document.createElement("strong");
      appendMarkdownInline(strong, match[5], notes);
      container.append(strong);
    } else if (match[6]) {
      const emphasis = document.createElement("em");
      appendMarkdownInline(emphasis, match[6], notes);
      container.append(emphasis);
    } else if (match[7]) {
      const code = document.createElement("code");
      code.textContent = match[7];
      container.append(code);
    }

    cursor = tokenPattern.lastIndex;
  }

  if (cursor < text.length) container.append(text.slice(cursor));
}

function appendMarkdownBlocks(container, lines, notes) {
  let index = 0;

  while (index < lines.length) {
    if (!lines[index].trim()) {
      index += 1;
      continue;
    }

    if (lines[index].startsWith(">")) {
      const quote = document.createElement("blockquote");
      const quoteLines = [];
      while (index < lines.length && lines[index].startsWith(">")) {
        quoteLines.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }

      const groups = quoteLines.join("\n").split(/\n\s*\n/);
      groups.forEach((group) => {
        const trimmed = group.replace(/\s+/g, " ").trim();
        if (!trimmed) return;
        const element = trimmed.startsWith("— ") ? document.createElement("cite") : document.createElement("p");
        appendMarkdownInline(element, trimmed.replace(/^—\s*/, ""), notes);
        quote.append(element);
      });
      container.append(quote);
      continue;
    }

    if (/^\s*[-*]\s+/.test(lines[index])) {
      const parsedList = parseMarkdownList(lines, index, notes);
      container.append(parsedList.list);
      index = parsedList.nextIndex;
      continue;
    }

    const paragraphLines = [];
    while (
      index < lines.length
      && lines[index].trim()
      && !lines[index].startsWith(">")
      && !/^\s*[-*]\s+/.test(lines[index])
    ) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    const paragraph = document.createElement("p");
    appendMarkdownInline(paragraph, paragraphLines.join(" "), notes);
    container.append(paragraph);
  }
}

function parseMarkdownList(lines, startIndex, notes) {
  const firstItem = lines[startIndex].match(/^(\s*)[-*]\s+(.+)$/);
  const baseIndent = firstItem[1].length;
  const list = document.createElement("ul");
  let index = startIndex;
  let lastItem = null;

  while (index < lines.length) {
    const itemMatch = lines[index].match(/^(\s*)[-*]\s+(.+)$/);
    if (!itemMatch) {
      const continuationIndent = lines[index].match(/^\s*/)[0].length;
      if (lastItem && lines[index].trim() && continuationIndent > baseIndent) {
        lastItem.append(" ");
        appendMarkdownInline(lastItem, lines[index].trim(), notes);
        index += 1;
        continue;
      }
      break;
    }

    const itemIndent = itemMatch[1].length;
    if (itemIndent < baseIndent) break;
    if (itemIndent > baseIndent) {
      if (!lastItem) break;
      const nestedList = parseMarkdownList(lines, index, notes);
      lastItem.append(nestedList.list);
      index = nestedList.nextIndex;
      continue;
    }

    lastItem = document.createElement("li");
    appendMarkdownInline(lastItem, itemMatch[2], notes);
    list.append(lastItem);
    index += 1;
  }

  return { list, nextIndex: index };
}

function parseMarkdownRecord(markdown, company) {
  const { lines, notes } = extractMarkdownNotes(markdown);
  const titleLineIndex = lines.findIndex((line) => /^#\s+/.test(line));
  if (titleLineIndex === -1) throw new Error(`content/${company}.md needs a # company name`);

  const title = lines[titleLineIndex].replace(/^#\s+/, "").trim();
  const sections = [];
  let currentSection = { title: null, lines: [] };

  lines.slice(titleLineIndex + 1).forEach((line) => {
    const heading = line.match(/^##\s+(.+)$/);
    if (heading) {
      sections.push(currentSection);
      currentSection = { title: heading[1].trim(), lines: [] };
    } else {
      currentSection.lines.push(line);
    }
  });
  sections.push(currentSection);

  const article = document.createElement("article");
  const header = document.createElement("header");
  const headingWrap = document.createElement("div");
  const heading = document.createElement("h1");
  const summary = document.createElement("p");
  const commitmentList = document.createElement("div");

  article.className = "analysis";
  article.dataset.accent = company;
  header.className = "analysis__header";
  heading.id = "analysis-title";
  heading.textContent = title;
  summary.className = "analysis__summary";
  appendMarkdownInline(summary, sections[0].lines.filter((line) => line.trim()).join(" "), notes);
  commitmentList.className = "commitment-list";
  if (disclosureCompanies.has(company)) {
    commitmentList.classList.add("commitment-list--disclosure");
  }
  headingWrap.append(heading);
  header.append(headingWrap, summary);
  article.append(header);

  sections.slice(1).forEach((section) => {
    if (!section.title) return;
    const isFurtherReading = section.title.toLowerCase() === "further reading";
    const isDisclosure = !isFurtherReading && disclosureCompanies.has(company);
    const element = document.createElement(isFurtherReading ? "aside" : isDisclosure ? "details" : "section");
    const sectionHeading = document.createElement("h3");
    const sectionBody = isFurtherReading || isDisclosure ? document.createElement("div") : element;

    element.className = isFurtherReading
      ? "sources-box"
      : isDisclosure
        ? "commitment commitment--disclosure"
        : "commitment";
    if (isFurtherReading) sectionBody.className = "sources-box__content";
    if (isDisclosure) sectionBody.className = "commitment__body";
    if (isFurtherReading) element.setAttribute("aria-label", `${title} further reading`);
    sectionHeading.textContent = section.title;

    if (isDisclosure) {
      const disclosureSummary = document.createElement("summary");
      disclosureSummary.className = "commitment__summary";
      disclosureSummary.append(sectionHeading);
      element.append(disclosureSummary);
    } else {
      element.append(sectionHeading);
    }

    appendMarkdownBlocks(sectionBody, section.lines, notes);
    if (isFurtherReading || isDisclosure) element.append(sectionBody);

    if (isFurtherReading) article.append(element);
    else commitmentList.append(element);
  });

  article.insertBefore(commitmentList, article.querySelector(".sources-box"));
  return article;
}

function appendArchiveMarkdown(container, lines, notes, { disclosures = false } = {}) {
  let currentContainer = container;
  let currentDisclosureRow = null;
  let pendingLines = [];

  const flush = () => {
    let contentLines = pendingLines;

    if (currentDisclosureRow) {
      // Optional "Date: YYYY-MM" and "Status: …" lines directly below the heading.
      let metadataEnd = 0;
      for (; metadataEnd < contentLines.length; metadataEnd += 1) {
        const line = contentLines[metadataEnd].trim();
        if (!line) continue;
        const date = line.match(/^Date:\s*(\d{4})-(\d{2})$/i);
        const status = line.match(/^Status:\s*(\w+)$/i)?.[1].toLowerCase();
        if (date && date[2] >= 1 && date[2] <= 12) currentDisclosureRow.dataset.date = `${date[1]}-${date[2]}`;
        else if (statusInfo[status]) currentDisclosureRow.dataset.status = status;
        else break;
      }
      contentLines = contentLines.slice(metadataEnd);

      if (currentDisclosureRow.dataset.date) {
        const time = document.createElement("time");
        time.className = "archive-disclosure-date";
        time.dateTime = currentDisclosureRow.dataset.date;
        time.textContent = formatRecordDate(currentDisclosureRow.dataset.date);
        currentDisclosureRow.classList.add("archive-disclosure-row--dated");
        currentDisclosureRow.prepend(time);
      }
    }

    appendMarkdownBlocks(currentContainer, contentLines, notes);
    pendingLines = [];
    currentDisclosureRow = null;
  };

  lines.forEach((line) => {
    const sectionHeading = line.match(/^##\s+(.+)$/);
    const subsectionHeading = line.match(/^###\s+(.+)$/);

    if (sectionHeading) {
      flush();
      if (disclosures) {
        const row = document.createElement("div");
        const disclosure = document.createElement("details");
        const summary = document.createElement("summary");
        const heading = document.createElement("h3");
        const body = document.createElement("div");
        row.className = "archive-disclosure-row";
        disclosure.className = "commitment commitment--disclosure archive-disclosure";
        summary.className = "commitment__summary";
        body.className = "commitment__body";
        heading.textContent = sectionHeading[1].trim();
        summary.append(heading);
        disclosure.append(summary, body);
        row.append(disclosure);
        container.append(row);
        currentContainer = body;
        currentDisclosureRow = row;
      } else {
        const section = document.createElement("section");
        const heading = document.createElement("h3");
        section.className = "archive-section";
        heading.textContent = sectionHeading[1].trim();
        section.append(heading);
        container.append(section);
        currentContainer = section;
      }
    } else if (subsectionHeading) {
      flush();
      const heading = document.createElement("h4");
      heading.textContent = subsectionHeading[1].trim();
      currentContainer.append(heading);
    } else {
      pendingLines.push(line);
    }
  });
  flush();
}

function enhanceTrustTimeline(archive) {
  const section = [...archive.querySelectorAll(".commitment--disclosure")]
    .find((entry) => entry.querySelector("h3")?.textContent === "Long-Term Benefit Trust");
  const heading = [...(section?.querySelectorAll("h4") || [])]
    .find((entry) => entry.textContent === "Timeline");
  const list = heading?.nextElementSibling;
  if (list?.tagName !== "UL") return;

  const timeline = document.createElement("ol");
  timeline.className = "trust-timeline";
  timeline.setAttribute("aria-label", "Long-Term Benefit Trust timeline");
  [...list.children].forEach((item) => {
    const date = item.firstElementChild;
    if (date?.tagName !== "STRONG") {
      timeline.append(item);
      return;
    }
    const label = document.createElement("span");
    label.className = "trust-timeline__date";
    label.textContent = date.textContent.replace(/:$/, "");
    date.remove();
    const description = document.createElement("div");
    description.className = "trust-timeline__event";
    description.append(...item.childNodes);
    item.append(label, description);
    timeline.append(item);
  });
  list.replaceWith(timeline);
}

function parseFullMarkdownRecord(markdown, company) {
  const { lines, notes } = extractMarkdownNotes(markdown);
  const titleLineIndex = lines.findIndex((line) => /^#\s+/.test(line));
  if (titleLineIndex === -1) throw new Error(`content/full/${company}.md needs a # company name`);

  const article = document.createElement("article");
  const header = document.createElement("header");
  const headingWrap = document.createElement("div");
  const heading = document.createElement("h1");
  const archive = document.createElement("div");

  article.className = "analysis analysis--full-record";
  article.dataset.accent = company;
  header.className = "analysis__header";
  heading.id = "analysis-title";
  heading.textContent = lines[titleLineIndex].replace(/^#\s+/, "").trim();
  archive.className = "archive-record";
  if (disclosureCompanies.has(company)) {
    archive.classList.add("archive-record--disclosure");
  }
  headingWrap.append(heading);
  header.append(headingWrap);
  appendArchiveMarkdown(archive, lines.slice(titleLineIndex + 1), notes, {
    disclosures: disclosureCompanies.has(company),
  });
  if (!archive.querySelector(".archive-disclosure-row")) archive.classList.remove("archive-record--disclosure");
  if (company === "anthropic") enhanceTrustTimeline(archive);
  article.append(header, archive);
  return article;
}

async function loadMarkdownRecord(company, { full = false } = {}) {
  const cacheKey = `${full ? "full" : "current"}:${company}`;
  if (!markdownRecordCache.has(cacheKey)) {
    const path = full ? `content/full/${company}.md` : `content/${company}.md`;
    const record = fetch(path)
      .then((response) => {
        if (!response.ok) throw new Error(`Could not load ${path}`);
        return response.text();
      })
      .then((markdown) => (
        full ? parseFullMarkdownRecord(markdown, company) : parseMarkdownRecord(markdown, company)
      ))
      .catch((error) => {
        markdownRecordCache.delete(cacheKey);
        throw error;
      });
    markdownRecordCache.set(cacheKey, record);
  }

  return (await markdownRecordCache.get(cacheKey)).cloneNode(true);
}

function renderTimeline(company = "overview") {
  const data = timelineData[company] || timelineData.overview;
  timelinePanel.style.setProperty(
    "--timeline-accent",
    company === "overview" ? "#981f1f" : accentColors[company],
  );

  const events = [...data.events].reverse().map((event) => {
    const item = document.createElement("li");
    const time = document.createElement("time");
    const title = document.createElement("h3");
    const summary = document.createElement("p");
    const source = document.createElement("a");

    time.dateTime = event.date;
    time.textContent = event.label;
    title.textContent = event.title;
    source.className = "timeline-source";
    source.href = timelineSources[event.title];
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = "[*]";
    source.setAttribute("aria-label", `Source for ${event.title}`);
    title.append(" ", source);
    summary.textContent = event.summary;
    item.append(time, title, summary);
    return item;
  });

  timelineList.replaceChildren(...events);
}

function closeReferences(except = null) {
  document.querySelectorAll('.ref[data-open="true"]').forEach((reference) => {
    if (reference === except) return;
    reference.dataset.open = "false";
    reference.querySelector(".ref__trigger")?.setAttribute("aria-expanded", "false");
  });
}

function bindReferences(root = analysisContent) {
  root.querySelectorAll(".ref__trigger").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const reference = trigger.closest(".ref");
      const willOpen = reference.dataset.open !== "true";
      closeReferences(reference);
      reference.dataset.open = String(willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });
}

function positionReaderTooltip(reference) {
  const reader = reference.closest(".commitment-reader[open]");
  if (!reader) return;
  const tooltip = reference.querySelector(".ref__popover");
  const bounds = reader.getBoundingClientRect();
  const anchor = reference.querySelector(".ref__trigger").getBoundingClientRect();
  const inset = 16;
  const leftEdge = Math.max(0, bounds.left) + inset;
  const rightEdge = Math.min(innerWidth, bounds.right) - inset;
  const topEdge = Math.max(0, bounds.top) + inset;
  const bottomEdge = Math.min(innerHeight, bounds.bottom) - inset;
  tooltip.style.width = `${Math.max(0, Math.min(360, rightEdge - leftEdge))}px`;
  tooltip.style.maxHeight = `${Math.max(0, bottomEdge - topEdge)}px`;
  const size = tooltip.getBoundingClientRect();
  const left = Math.max(leftEdge, Math.min(anchor.left + anchor.width / 2 - size.width / 2, rightEdge - size.width));
  const above = anchor.top - size.height - 8;
  const top = Math.max(topEdge, Math.min(above >= topEdge ? above : anchor.bottom + 8, bottomEdge - size.height));
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

for (const eventName of ["pointerover", "focusin"]) {
  document.addEventListener(eventName, (event) => {
    const reference = event.target.closest(".commitment-reader .ref");
    if (reference) positionReaderTooltip(reference);
  });
}

function repositionReaderTooltips(event) {
  if (event?.target instanceof Element && event.target.closest(".ref__popover")) return;
  document.querySelectorAll('.commitment-reader[open] .ref:hover, .commitment-reader[open] .ref:focus-within, .commitment-reader[open] .ref[data-open="true"]')
    .forEach(positionReaderTooltip);
}
document.addEventListener("scroll", repositionReaderTooltips, { capture: true, passive: true });
window.addEventListener("resize", repositionReaderTooltips);

function sourcePublisher(url) {
  const hostname = url.hostname.replace(/^www\./, "");
  const publisherNames = [
    [/anthropic\.com$/, "Anthropic"],
    [/openai\.com$/, "OpenAI"],
    [/deepmind\.google$/, "Google DeepMind"],
    [/(^|\.)google\.com$/, "Google"],
    [/microsoft\.com$/, "Microsoft"],
    [/meta\.com$/, "Meta"],
    [/(^|\.)x\.ai$/, "xAI"],
    [/lesswrong\.com$/, "LessWrong"],
    [/bidenwhitehouse\.archives\.gov$/, "White House archive"],
    [/gov\.uk$/, "UK Government"],
    [/nist\.gov$/, "NIST"],
    [/futureoflife\.org$/, "Future of Life Institute"],
    [/web\.archive\.org$/, "Internet Archive"],
    [/washingtonpost\.com$/, "The Washington Post"],
    [/bloomberg\.com$/, "Bloomberg"],
    [/fortune\.com$/, "Fortune"],
    [/x\.com$/, "X"],
  ];
  return publisherNames.find(([pattern]) => pattern.test(hostname))?.[1] || hostname;
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
  return Promise.resolve();
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => copyTextFallback(text));
  }
  return copyTextFallback(text);
}

// With a commitment (slug and title), numbering, ids, the permanent link, and
// the citation cover only that commitment.
function enhanceSources(company, article = analysisContent.querySelector(".analysis"), commitment = null) {
  if (!article) return;
  const scope = commitment ? `${company}-${commitment.slug}` : company;

  const links = [...article.querySelectorAll("a[href]")];
  const sourceByUrl = new Map();
  const sources = [];

  links.forEach((link) => {
    const url = new URL(link.getAttribute("href"), location.href);
    const key = url.href;
    let source = sourceByUrl.get(key);

    if (!source) {
      source = {
        number: sources.length + 1,
        href: key,
        title: url.href,
        publisher: sourcePublisher(url),
      };
      sources.push(source);
      sourceByUrl.set(key, source);
    }

    const marker = document.createElement("button");
    marker.className = "inline-citation";
    marker.type = "button";
    marker.textContent = `[${source.number}]`;
    marker.dataset.sourceTarget = `source-${scope}-${source.number}`;
    marker.setAttribute("aria-label", `Show source ${source.number}: ${source.title}`);
    link.after(marker);
  });

  if (!sources.length) return;

  const footer = document.createElement("footer");
  const header = document.createElement("div");
  const toggle = document.createElement("button");
  const actions = document.createElement("div");
  const citeButton = document.createElement("button");
  const permalink = document.createElement("a");
  const list = document.createElement("ol");

  footer.className = "record-sources";
  footer.setAttribute("aria-label", "Sources and citation tools");
  header.className = "record-sources__header";
  toggle.className = "record-sources__toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", `source-list-${scope}`);
  toggle.textContent = `Sources (${sources.length})`;

  actions.className = "record-sources__actions";
  citeButton.className = "record-sources__action record-sources__cite";
  citeButton.type = "button";
  citeButton.textContent = commitment ? "Cite this commitment" : "Cite this record";

  const permanentUrl = new URL(location.href);
  permanentUrl.hash = commitment ? `${company}/${commitment.slug}` : company;
  permalink.className = "record-sources__action";
  permalink.href = permanentUrl.href;
  permalink.textContent = "Permanent link";

  list.className = "record-sources__list";
  list.id = `source-list-${scope}`;
  list.hidden = true;

  sources.forEach((source) => {
    const item = document.createElement("li");
    const number = document.createElement("span");
    const body = document.createElement("span");
    const link = document.createElement("a");
    const publisher = document.createElement("span");

    item.id = `source-${scope}-${source.number}`;
    number.className = "record-source__number";
    number.textContent = `[${source.number}]`;
    body.className = "record-source__body";
    link.href = source.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = source.title;
    publisher.className = "record-source__publisher";
    publisher.textContent = source.publisher;
    body.append(link, publisher);
    item.append(number, body);
    list.append(item);
  });

  const recordName = article.querySelector("#analysis-title")?.textContent.trim() || company;
  const citationTitle = /commitments/i.test(recordName) ? recordName : `${recordName} commitments`;
  const accessed = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const citation = commitment
    ? `“${commitment.title},” ${companyName(company)} commitments (based on AI Lab Watch research), accessed ${accessed}, ${permanentUrl.href}.`
    : `“${citationTitle},” Commitments (based on AI Lab Watch research), accessed ${accessed}, ${permanentUrl.href}.`;
  citeButton.addEventListener("click", async () => {
    await copyText(citation);
    citeButton.textContent = "Citation copied";
  });

  actions.append(citeButton, permalink);
  header.append(toggle, actions);
  footer.append(header, list);
  article.append(footer);
}

function enhanceRecord() {
  const article = analysisContent.querySelector(".analysis");
  const header = article.querySelector(".analysis__header");
  const disclosures = [...article.querySelectorAll("details.commitment--disclosure")];
  if (!disclosures.length) return;
  const controls = document.createElement("div");
  controls.className = "record-controls";

  if (disclosures.length) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    const updateLabel = () => {
      toggle.textContent = disclosures.every((entry) => entry.open) ? "Collapse all" : "Expand all";
    };
    toggle.addEventListener("click", () => {
      const open = !disclosures.every((entry) => entry.open);
      disclosures.forEach((entry) => { entry.open = open; });
      updateLabel();
    });
    disclosures.forEach((entry) => entry.addEventListener("toggle", updateLabel));
    updateLabel();
    controls.append(toggle);
  }

  const titleRow = header.querySelector("h1")?.parentElement ?? header;
  titleRow.classList.add("analysis__titlerow");
  titleRow.append(controls);
}

const reader = document.querySelector(".commitment-reader");
const readerTitle = reader.querySelector("h1");
const readerMeta = reader.querySelector(".commitment-reader__meta");
const readerBody = reader.querySelector(".commitment-reader__body");
let readerRequest = 0;
let readerAddedHistory = false;
let pressedOutsideReader = false;

const isOutsideReader = (event) => {
  const bounds = reader.getBoundingClientRect();
  return event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom;
};
reader.addEventListener("pointerdown", (event) => {
  pressedOutsideReader = event.target === reader && isOutsideReader(event);
});
reader.addEventListener("click", (event) => {
  if (pressedOutsideReader && event.target === reader && isOutsideReader(event)) reader.close();
  pressedOutsideReader = false;
});
reader.addEventListener("close", () => {
  pressedOutsideReader = false;
  readerRequest += 1;
  document.body.classList.remove("has-commitment-reader");
  // Closing returns the address bar to the page underneath.
  if (location.hash.includes("/")) {
    if (readerAddedHistory) history.back();
    else history.replaceState(null, "", `${location.pathname}${location.search}${activeCompany ? `#${activeCompany}` : ""}`);
  }
  readerAddedHistory = false;
});

function findCommitmentRow(record, match) {
  const slug = slugify(match);
  return [...record.querySelectorAll(".archive-disclosure-row")]
    .find((row) => slugify(row.querySelector("h3").textContent) === slug);
}

// Opens one commitment by title or slug, and puts its link in the address bar
// so Back closes it and the address can be shared as is.
async function openCommitmentReader(company, match) {
  const request = ++readerRequest;
  let row = null;
  try {
    row = findCommitmentRow(await loadMarkdownRecord(company, { full: true }), match);
  } catch (error) {
    row = null;
  }
  if (request !== readerRequest) return;

  if (row) {
    const title = row.querySelector("h3").textContent;
    const slug = slugify(title);
    readerTitle.textContent = title;
    describeCommitment(readerMeta, { company: companyName(company), date: row.dataset.date, status: row.dataset.status });
    readerBody.replaceChildren(...row.querySelector(".commitment__body").childNodes);
    enhanceSources(company, readerBody, { slug, title });
    bindReferences(readerBody);
    const url = `${location.pathname}${location.search}#${company}/${slug}`;
    if (location.hash !== `#${company}/${slug}`) {
      if (reader.open) history.replaceState(null, "", url);
      else {
        history.pushState(null, "", url);
        readerAddedHistory = true;
      }
    }
  } else {
    readerTitle.textContent = "Commitment not found";
    describeCommitment(readerMeta, { company: companyName(company) });
    readerBody.textContent = "This commitment couldn’t be loaded. Close this view and try again.";
  }
  if (!reader.open) {
    reader.showModal();
    document.body.classList.add("has-commitment-reader");
  }
  reader.scrollTop = 0;
  readerTitle.focus();
}

function setupCommitmentCarousel() {
  const carousel = document.querySelector(".commitment-carousel");
  if (!carousel) return;

  const track = carousel.querySelector(".commitment-carousel__track");
  const previous = document.querySelector("[data-carousel-previous]");
  const next = document.querySelector("[data-carousel-next]");
  const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const updateControls = () => {
    const maximumScroll = track.scrollWidth - track.clientWidth;
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= maximumScroll - 1;
  };

  const move = (direction) => {
    track.scrollBy({
      left: direction * Math.round(track.clientWidth * 0.82),
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  };

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  track.addEventListener("scroll", updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(track);
  updateControls();
  return updateControls;
}

const latestCount = 8;

function latestCard(company, row) {
  const title = row.querySelector("h3").textContent.trim();
  const item = document.createElement("li");
  const card = document.createElement("article");
  const content = document.createElement("div");
  const heading = document.createElement("h2");
  const summary = document.createElement("p");
  const meta = document.createElement("span");
  const trigger = document.createElement("button");

  card.className = "commitment-snapshot";
  if (row.dataset.status) card.dataset.status = row.dataset.status;
  else card.classList.add("commitment-snapshot--unassessed");
  content.className = "commitment-snapshot__content";
  heading.className = "commitment-snapshot__title";
  heading.textContent = title;
  summary.className = "commitment-snapshot__summary";
  summary.textContent = firstSentence(row.querySelector(".commitment__body"));
  meta.className = "commitment-snapshot__meta";
  describeCommitment(meta, { company: companyName(company), date: row.dataset.date, status: row.dataset.status });
  trigger.type = "button";
  trigger.className = "commitment-snapshot__toggle";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-label", `Read ${title}`);
  trigger.addEventListener("click", () => openCommitmentReader(company, title));
  content.append(heading, summary, meta, trigger);
  card.append(content);
  item.append(card);
  return item;
}

// The first sentence of an entry's first paragraph, without notes or citations.
function firstSentence(body) {
  const paragraph = body.querySelector("p")?.cloneNode(true);
  paragraph?.querySelectorAll(".ref, .inline-citation").forEach((note) => note.remove());
  const paragraphText = paragraph?.textContent.trim() || "";
  const sentenceText = paragraphText.replace(/\b(?:e\.g\.|i\.e\.|Mr\.|Mrs\.|Dr\.|Prof\.|vs\.)/gi,
    (abbreviation) => abbreviation.replaceAll(".", "\uE000"));
  return (sentenceSegmenter.segment(sentenceText)[Symbol.iterator]().next().value?.segment || "").replaceAll("\uE000", ".");
}

// Newest first; undated entries keep their Markdown order at the end.
function byNewest(a, b) {
  return (b.dataset.date || "").localeCompare(a.dataset.date || "");
}

function buildCompanyGrid(record, company) {
  const archive = record.querySelector(".archive-record, .commitment-list");
  const sections = [...record.querySelectorAll("details.commitment--disclosure")]
    .sort((a, b) => byNewest(a.closest(".archive-disclosure-row") || a, b.closest(".archive-disclosure-row") || b));
  const grid = document.createElement("div");
  grid.className = "company-commitments";
  // Text above the first ## heading becomes the Summary card. Keep empty
  // placeholders for records whose summaries are still being drafted.
  const intro = [...archive.children].filter((element) => !element.matches(".archive-disclosure-row, .commitment"));
  if (intro.length || summaryPlaceholderCompanies.has(company)) {
    const overview = document.createElement("section");
    overview.className = "company-summary";
    const overviewHeading = document.createElement("h2");
    overviewHeading.textContent = "Summary";
    overview.append(overviewHeading, ...intro);
    grid.append(overview);
  }
  const furtherReading = [];

  sections.forEach((section, sectionIndex) => {
    const row = section.closest(".archive-disclosure-row");
    const title = section.querySelector("h3").textContent;
    const body = section.querySelector(".commitment__body");
    if (title.toLowerCase() === "further reading") {
      const reading = document.createElement("section");
      reading.className = "company-further-reading archive-record";
      const heading = document.createElement("h2");
      heading.textContent = title;
      reading.append(heading, ...body.childNodes);
      furtherReading.push(reading);
    } else {
      const card = document.createElement("article");
      card.className = "commitment-snapshot";
      if (row?.dataset.status) card.dataset.status = row.dataset.status;
      else card.classList.add("commitment-snapshot--unassessed");
      const content = document.createElement("div");
      content.className = "commitment-snapshot__content";
      const heading = document.createElement("h2");
      heading.className = "commitment-snapshot__title";
      heading.textContent = title === "To submit to independent audits" ? "Independent Auditing" : title;
      const summary = document.createElement("p");
      summary.className = "commitment-snapshot__summary";
      summary.textContent = firstSentence(body);
      const meta = document.createElement("span");
      meta.className = "commitment-snapshot__meta";
      describeCommitment(meta, { date: row?.dataset.date, status: row?.dataset.status });
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "commitment-snapshot__toggle";
      const expandedBody = document.createElement("div");
      expandedBody.className = "commitment-snapshot__expanded";
      expandedBody.id = `expanded-${company}-${sectionIndex}`;
      expandedBody.hidden = true;
      for (const element of body.children) {
        if (/^H[1-6]$/.test(element.tagName)) break;
        const copy = element.cloneNode(true);
        expandedBody.append(copy);
      }
      trigger.setAttribute("aria-label", `Expand ${heading.textContent}`);
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", expandedBody.id);
      trigger.addEventListener("click", () => {
        const expanded = expandedBody.hidden;
        expandedBody.hidden = !expanded;
        summary.hidden = expanded;
        card.classList.toggle("commitment-snapshot--expanded", expanded);
        trigger.setAttribute("aria-expanded", String(expanded));
        trigger.setAttribute("aria-label", `${expanded ? "Collapse" : "Expand"} ${heading.textContent}`);
      });
      const seeMore = document.createElement("button");
      seeMore.type = "button";
      seeMore.className = "commitment-snapshot__more";
      seeMore.textContent = "See more";
      seeMore.setAttribute("aria-haspopup", "dialog");
      seeMore.setAttribute("aria-label", `See full ${heading.textContent}`);
      seeMore.addEventListener("click", () => openCommitmentReader(company, title));
      expandedBody.append(seeMore);
      content.append(heading, summary, expandedBody, meta, trigger);
      card.append(content);
      grid.append(card);
    }
    (row || section).remove();
  });
  archive.classList.remove("archive-record--disclosure");
  archive.append(grid, ...furtherReading);
  record.classList.add("analysis--card-grid");
}

// Status counts double as the legend and as a filter for the cards.
function buildStatusFilter(record, company) {
  const grid = record.querySelector(".company-commitments");
  const assessed = [...(grid?.querySelectorAll(".commitment-snapshot[data-status]") || [])];
  if (!assessed.length) return;

  const filter = document.createElement("div");
  filter.className = "status-filter";
  filter.setAttribute("role", "group");
  filter.setAttribute("aria-label", "Show commitments by status");
  let active = null;

  const buttons = statusOrder.map((status) => {
    const count = assessed.filter((card) => card.dataset.status === status).length;
    const key = statusKey(status, { scope: company, text: `${count} ${statusInfo[status].label}`, control: "button" });
    const button = key.querySelector("button");
    button.dataset.status = status;
    button.disabled = !count;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      active = active === status ? null : status;
      buttons.forEach((entry) => entry.setAttribute("aria-pressed", String(entry.dataset.status === active)));
      [...grid.children].forEach((card) => { card.hidden = Boolean(active) && card.dataset.status !== active; });
    });
    filter.append(key);
    return button;
  });

  record.querySelector(".analysis__header").append(filter);
}

async function openCompany(company, options = {}) {
  const card = cards.find((item) => item.dataset.company === company);
  if (!card) return;
  const requestId = ++recordRequest;
  const requestedFullRecord = fullRecordMode;
  loadStatus.hidden = false;
  loadStatus.textContent = `Opening ${card.querySelector(".company-card__name").textContent}…`;

  let record;
  try {
    record = await loadMarkdownRecord(company, { full: requestedFullRecord });
  } catch (error) {
    if (requestId !== recordRequest) return;
    loadStatus.textContent = "This record couldn’t be loaded. Please select the company again to retry.";
    return;
  }

  if (requestId !== recordRequest || requestedFullRecord !== fullRecordMode) return;

  loadStatus.hidden = true;
  if (!activeCompany) directoryScroll = window.scrollY;
  cards.forEach((item) => item.setAttribute("aria-expanded", String(item === card)));
  const useGrid = gridCompanies.has(company);
  analysisContent.replaceChildren(record);
  analysisShell.hidden = false;
  activeCompany = company;
  showCompanyRail(company);
  enhanceSources(company);
  if (useGrid) {
    buildCompanyGrid(record, company);
    buildStatusFilter(record, company);
  }
  enhanceRecord();
  bindReferences();
  renderTimeline(company);
  const heading = record.querySelector("#analysis-title");
  heading.tabIndex = -1;
  document.title = `${heading.textContent} · AI safety commitments`;

  if (options.updateHash !== false) {
    if (location.hash !== `#${company}`) {
      history.pushState(null, "", `${location.pathname}${location.search}#${company}`);
    }
  }

  if (options.scroll !== false) {
    requestAnimationFrame(() => {
      if (requestId !== recordRequest) return;
      window.scrollTo({ top: 0, behavior: "auto" });
      heading.focus({ preventScroll: true });
      const activeLink = companyRail.querySelector('[aria-current="true"]');
      if (matchMedia("(max-width: 820px)").matches && activeLink) {
        companyRailList.scrollLeft = Math.max(0, activeLink.parentElement.offsetLeft - companyRailList.offsetLeft - 12);
      }
    });
  }
}

function setFullRecordMode(enabled) {
  fullRecordMode = enabled;
  document.body.dataset.recordMode = enabled ? "full" : "current";
  timelinePanel.hidden = enabled;

  if (activeCompany) {
    openCompany(activeCompany, { scroll: false, updateHash: false });
  }
}

function closeCompany({ restoreFocus = true, updateHash = true } = {}) {
  recordRequest += 1;
  const activeCard = document.querySelector(`[data-company="${activeCompany}"]`);
  cards.forEach((card) => card.setAttribute("aria-expanded", "false"));
  closeReferences();
  analysisShell.hidden = true;
  analysisContent.replaceChildren();
  loadStatus.hidden = true;
  activeCompany = null;
  hideCompanyRail();
  renderTimeline();
  document.title = "AI safety commitments";
  if (updateHash && location.hash !== "#companies") {
    history.pushState(null, "", `${location.pathname}${location.search}#companies`);
  }
  if (restoreFocus) {
    activeCard?.focus({ preventScroll: true });
    window.scrollTo({ top: directoryScroll, behavior: "auto" });
  }
}

cards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openCompany(card.dataset.company);
  });
});

closeButton.addEventListener("click", () => closeCompany());

// "#openai" opens a record; "#openai/commitment-title" also opens that commitment.
async function routeFromHash({ initial = false } = {}) {
  const [company, slug] = location.hash.slice(1).split("/");
  if (!slug && reader.open) reader.close();
  if (cards.some((card) => card.dataset.company === company)) {
    if (company !== activeCompany) await openCompany(company, { updateHash: false, scroll: !initial });
    if (slug && activeCompany === company) openCommitmentReader(company, slug);
  } else if (!initial && activeCompany && (!company || company === "companies")) {
    closeCompany({ updateHash: false });
  }
}

window.addEventListener("hashchange", () => routeFromHash());

// A printed record includes the contents of its closed disclosures as well.
let printDisclosures = [];
window.addEventListener("beforeprint", () => {
  printDisclosures = [...analysisContent.querySelectorAll("details:not([open])")];
  printDisclosures.forEach((entry) => { entry.open = true; });
});
window.addEventListener("afterprint", () => {
  printDisclosures.forEach((entry) => { entry.open = false; });
  printDisclosures = [];
});

document.addEventListener("click", (event) => {
  const citation = event.target.closest(".inline-citation");
  const sourceToggle = event.target.closest(".record-sources__toggle");
  if (citation || sourceToggle) {
    const container = event.target.closest(".commitment-reader, .analysis");
    const list = container?.querySelector(".record-sources__list");
    const toggle = container?.querySelector(".record-sources__toggle");
    if (list && toggle) {
      list.hidden = citation ? false : !list.hidden;
      toggle.setAttribute("aria-expanded", String(!list.hidden));
      if (citation) {
        list.querySelectorAll("[data-targeted]").forEach((item) => item.removeAttribute("data-targeted"));
        const target = [...list.children].find((item) => item.id === citation.dataset.sourceTarget);
        target?.setAttribute("data-targeted", "true");
        target?.scrollIntoView({ block: "center" });
      }
    }
  }
  if (!event.target.closest(".ref")) closeReferences();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (document.querySelector(".commitment-reader[open]")) return;
  if (document.querySelector('.ref[data-open="true"]')) {
    closeReferences();
    return;
  }
  if (activeCompany) closeCompany();
});

function positionCommitmentTileLabel(tile) {
  const bounds = tile.getBoundingClientRect();
  const left = Math.max(130, Math.min(window.innerWidth - 130, bounds.left + bounds.width / 2));
  tile.style.setProperty("--label-left", `${left}px`);
  tile.style.setProperty("--label-top", `${bounds.top}px`);
}

// Assessed companies get one square per commitment, sorted by status, plus
// counts. The Latest row takes the newest dated entries from every record.
async function decorateFromRecords() {
  const legend = document.querySelector(".status-legend");
  const dated = [];

  await Promise.all(cards.map(async (card) => {
    const company = card.dataset.company;
    let record;
    try {
      record = await loadMarkdownRecord(company, { full: true });
    } catch (error) {
      return;
    }

    const rows = [...record.querySelectorAll(".archive-disclosure-row")]
      .filter((row) => row.querySelector("h3").textContent.trim().toLowerCase() !== "further reading");
    rows.filter((row) => row.dataset.date).forEach((row) => dated.push({ company, row }));
    if (!gridCompanies.has(company) || !rows.length) return;

    const rank = (row) => (statusInfo[row.dataset.status] ? statusOrder.indexOf(row.dataset.status) : statusOrder.length);
    const strip = document.createElement("div");
    strip.className = "company-commitment-strip";

    [...rows].sort((a, b) => rank(a) - rank(b) || byNewest(a, b)).forEach((row) => {
      const title = row.querySelector("h3").textContent.trim();
      const status = statusInfo[row.dataset.status];
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "company-commitment-tile";
      if (status) tile.dataset.status = row.dataset.status;
      tile.dataset.label = status ? `${title} · ${status.label}` : title;
      tile.setAttribute("aria-label", `${title}${status ? `, ${status.label.toLowerCase()}` : ""}`);
      tile.addEventListener("pointerenter", () => positionCommitmentTileLabel(tile));
      tile.addEventListener("focus", () => positionCommitmentTileLabel(tile));
      tile.addEventListener("click", () => openCommitmentReader(company, title));
      strip.append(tile);
    });

    const counts = document.createElement("span");
    counts.className = "company-counts";
    counts.textContent = statusOrder
      .map((status) => [rows.filter((row) => row.dataset.status === status).length, statusInfo[status].label.toLowerCase()])
      .filter(([count]) => count)
      .map(([count, label]) => `${count} ${label}`)
      .join(" · ");

    const item = card.closest("li");
    item.querySelector(".company-card__summary").hidden = true;
    item.classList.add("company-row--assessed");
    item.append(strip, counts);
    legend.hidden = false;
  }));

  // Records load in parallel, so ties keep directory order.
  const companyOrder = cards.map((card) => card.dataset.company);
  dated.sort((a, b) => byNewest(a.row, b.row) || companyOrder.indexOf(a.company) - companyOrder.indexOf(b.company));
  document.querySelector(".commitment-carousel__track")
    .replaceChildren(...dated.slice(0, latestCount).map(({ company, row }) => latestCard(company, row)));
  updateCarouselControls?.();
}

function setupStatusLegend() {
  const legend = document.querySelector(".status-legend");
  legend.prepend(...statusOrder.map((status) => statusKey(status, { scope: "legend" })));
}

const updateCarouselControls = setupCommitmentCarousel();
setupStatusLegend();
decorateFromRecords();
setFullRecordMode(fullRecordMode);
renderTimeline();
routeFromHash({ initial: true });
