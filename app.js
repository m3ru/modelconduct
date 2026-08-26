const cards = [...document.querySelectorAll(".company-card")];
const analysisShell = document.querySelector("#company-analysis");
const analysisContent = analysisShell.querySelector(".analysis-shell__content");
const analysisAccent = analysisShell.querySelector(".analysis-shell__accent");
const closeButton = analysisShell.querySelector(".analysis-close");
const timelinePanel = document.querySelector(".timeline-panel");
const timelineList = timelinePanel.querySelector(".timeline-list");

let activeCompany = null;

const accentColors = {
  anthropic: "var(--anthropic)",
  google: "var(--google)",
  openai: "var(--openai)",
  microsoft: "var(--microsoft)",
  meta: "var(--meta)",
  xai: "var(--xai)",
  other: "var(--other)",
};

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
  "AI Safety Policies": "https://blogs.microsoft.com/on-the-issues/2023/10/26/microsofts-ai-safety-policies/",
  "Review process remains opaque": "https://blogs.microsoft.com/on-the-issues/2023/10/26/microsofts-ai-safety-policies/",
  "AI Safety Summit policy overview": "https://transparency.meta.com/en-gb/policies/ai-safety-policies-for-safety-summit/",
  "No additional commitments found": "https://ailabwatch.org/resources/commitments#meta",
  "Draft risk framework": "https://data.x.ai/2025.02.20-RMF-Draft.pdf",
  "Publication deadline passes": "https://data.x.ai/2025.02.20-RMF-Draft.pdf",
  "System prompts promised": "https://github.com/xai-org/grok-prompts/",
  "Framework published": "https://www.lesswrong.com/posts/hQyrTDuTXpqkxrnoH/xai-s-new-safety-framework-is-dreadful",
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
  microsoft: {
    events: [
      {
        date: "2023-07",
        label: "July 2023",
        title: "White House commitments",
        summary: "Microsoft joins the shared commitments and announces additional promises.",
      },
      {
        date: "2023-10",
        label: "October 2023",
        title: "AI Safety Policies",
        summary: "Microsoft describes capability thresholds and a joint Deployment Safety Board with OpenAI.",
      },
      {
        date: "2024",
        label: "Public record",
        title: "Review process remains opaque",
        summary: "Thresholds, board details, and records of prior reviews remain unpublished.",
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
        date: "2025",
        label: "Current review",
        title: "No additional commitments found",
        summary: "The page identifies no separate Meta promises directly addressing extreme AI risks.",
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

function bindReferences() {
  analysisContent.querySelectorAll(".ref__trigger").forEach((trigger) => {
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

function openCompany(company, options = {}) {
  const template = document.querySelector(`#template-${company}`);
  const card = document.querySelector(`[data-company="${company}"]`);
  if (!template || !card) return;

  cards.forEach((item) => item.setAttribute("aria-expanded", String(item === card)));
  analysisContent.replaceChildren(template.content.cloneNode(true));
  analysisAccent.style.background = accentColors[company];
  analysisShell.hidden = false;
  activeCompany = company;
  bindReferences();
  renderTimeline(company);

  if (options.updateHash !== false) {
    history.replaceState(null, "", `#${company}`);
  }

  if (options.scroll !== false) {
    requestAnimationFrame(() => {
      analysisShell.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function closeCompany({ restoreFocus = true } = {}) {
  const activeCard = document.querySelector(`[data-company="${activeCompany}"]`);
  cards.forEach((card) => card.setAttribute("aria-expanded", "false"));
  closeReferences();
  analysisShell.hidden = true;
  analysisContent.replaceChildren();
  activeCompany = null;
  renderTimeline();
  history.replaceState(null, "", `${location.pathname}${location.search}#companies`);
  if (restoreFocus) activeCard?.focus();
}

cards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openCompany(card.dataset.company);
  });
});

closeButton.addEventListener("click", () => closeCompany());

document.addEventListener("click", (event) => {
  if (!event.target.closest(".ref")) closeReferences();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (document.querySelector('.ref[data-open="true"]')) {
    closeReferences();
    return;
  }
  if (activeCompany) closeCompany();
});

const initialCompany = location.hash.slice(1);
if (accentColors[initialCompany]) {
  openCompany(initialCompany, { scroll: false, updateHash: false });
} else {
  renderTimeline();
}
