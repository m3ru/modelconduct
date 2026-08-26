const cards = [...document.querySelectorAll(".company-card")];
const analysisShell = document.querySelector("#company-analysis");
const analysisContent = analysisShell.querySelector(".analysis-shell__content");
const analysisAccent = analysisShell.querySelector(".analysis-shell__accent");
const closeButton = analysisShell.querySelector(".analysis-close");
const menuButton = document.querySelector(".menu-button");
const siteNav = document.querySelector(".site-nav");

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
  history.replaceState(null, "", `${location.pathname}${location.search}#companies`);
  if (restoreFocus) activeCard?.focus();
}

cards.forEach((card) => {
  card.addEventListener("click", () => openCompany(card.dataset.company));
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

menuButton.addEventListener("click", () => {
  const willOpen = siteNav.dataset.open !== "true";
  siteNav.dataset.open = String(willOpen);
  menuButton.setAttribute("aria-expanded", String(willOpen));
  menuButton.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
});

siteNav.addEventListener("click", () => {
  siteNav.dataset.open = "false";
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
});

const initialCompany = location.hash.slice(1);
if (accentColors[initialCompany]) {
  openCompany(initialCompany, { scroll: false, updateHash: false });
}
