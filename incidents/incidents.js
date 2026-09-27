import { occurrenceBins, delayBins } from './metrics.mjs';
const list = document.querySelector('#incident-list');
const status = document.querySelector('#incident-status');
const scroller = document.querySelector('#incident-scroll');
const viewport = document.querySelector('.incident-viewport');
const empty = document.querySelector('#incident-empty');
let incidents = [];
let cards = [];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function updateEdges() {
  viewport.classList.toggle('has-above', scroller.scrollTop > 2);
  viewport.classList.toggle('has-below', scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop > 2);
}

function renderIncident(incident) {
  const item = element('li', 'incident');
  item.id = incident.id;
  item.dataset.company = incident.company_color;
  const details = element('details', 'incident-card');
  const summary = element('summary', 'incident-card__toggle');
  summary.append(element('h2', 'incident-card__title', incident.title));
  const body = element('div', 'incident-card__body');
  if (incident.excerpt) {
    const subtitle = element('p', 'incident-card__subtitle', incident.excerpt.text);
    const footnote = element('sup');
    const number = incident.excerpt.source;
    const reference = element('a', 'incident-card__reference', `[${number}]`);
    reference.href = `${location.pathname}#${incident.id}-source-${number}`;
    reference.setAttribute('aria-label', `Source ${number} for this excerpt`);
    footnote.append(reference);
    subtitle.append(document.createTextNode(' '), footnote);
    body.append(subtitle);
  }
  const metadata = element('dl', 'incident-card__metadata');
  for (const [label, value] of [['Lab', incident.lab], ['Model', incident.model], ['Occurred', incident.occurred]]) {
    const group = element('div');
    group.append(element('dt', '', label), element('dd', '', value));
    metadata.append(group);
  }
  body.append(metadata);
  if (incident.note) body.append(element('p', 'incident-card__note', incident.note));
  const sourceBlock = element('div', 'incident-card__source-block');
  sourceBlock.append(element('h3', '', 'Sources'));
  const sources = element('ol', 'incident-card__sources');
  incident.sources.forEach((url, index) => {
    const source = element('li');
    source.id = `${incident.id}-source-${index + 1}`;
    source.tabIndex = -1;
    const host = new URL(url).hostname.replace(/^www\./, '');
    const link = element('a', '', incident.source_labels?.[url] || host);
    link.href = url;
    source.append(link);
    if (index === 0) source.append(element('span', 'incident-card__source-note', ' · Primary'));
    if (incident.excerpt?.source === index + 1 && incident.excerpt.attribution) {
      source.append(element('span', 'incident-card__source-note', ` · ${incident.excerpt.attribution}`));
    }
    sources.append(source);
  });
  sourceBlock.append(sources);
  body.append(sourceBlock);
  details.append(summary, body);
  item.append(details);
  details.addEventListener('toggle', updateEdges);
  return item;
}

function renderChart(id, result, horizontal = false) {
  const chart = document.querySelector(`#${id}-chart`);
  chart.className = horizontal ? 'incident-bars horizontal' : 'incident-bars';
  const max = Math.max(1, ...result.bins.map(b => b.count));
  chart.replaceChildren();
  if (!result.bins.length) chart.append(element('p', '', 'No dates precise enough to plot.'));
  result.bins.forEach(bin => {
    const cell = element('div', 'incident-bar');
    cell.title = `${bin.label}: ${bin.count} incidents`;
    cell.setAttribute('aria-label', cell.title);
    const fill = element('span', 'incident-bar__fill');
    fill.style.setProperty('--size', `${100 * bin.count / max}%`);
    fill.setAttribute('aria-hidden', 'true');
    cell.append(element('span', 'incident-bar__label', bin.label), fill, element('span', 'incident-bar__count', String(bin.count)));
    chart.append(cell);
  });
  document.querySelector(`#${id}-note`).textContent = `${result.uncertain} ${result.uncertain === 1 ? 'entry has' : 'entries have'} dates too uncertain for these bins.`;
}
function renderIncidents() {
  cards.forEach(card => { card.hidden = false; });
  status.textContent = String(incidents.length);
  status.setAttribute('aria-label', `${incidents.length} ${incidents.length === 1 ? 'incident' : 'incidents'}`);
  empty.hidden = incidents.length !== 0;
  renderChart('occurrence', occurrenceBins(incidents));
  renderChart('delay', delayBins(incidents), true);
  requestAnimationFrame(updateEdges);
}

function revealHash() {
  if (!location.hash) return;
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  const card = target?.closest('.incident');
  if (!card) return;
  card.querySelector('details').open = true;
  requestAnimationFrame(() => target.scrollIntoView({ block: 'nearest' }));
}

async function loadIncidents() {
  status.textContent = '…';
  status.setAttribute('aria-label', 'Loading incidents');
  scroller.setAttribute('aria-busy', 'true');
  try {
    const response = await fetch('content/incidents.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    incidents = await response.json();
    incidents.sort((a, b) => b.occurred_sort.localeCompare(a.occurred_sort));
    cards = incidents.map(renderIncident);
    list.replaceChildren(...cards);
    empty.textContent = 'No incident records are available.';
    renderIncidents();
    revealHash();
  } catch (error) {
    status.textContent = '—';
    status.setAttribute('aria-label', 'Unable to load incidents');
    empty.hidden = false;
    empty.replaceChildren(document.createTextNode('The incident record could not be loaded. '));
    const retry = element('button', 'incident-text-button', 'Try again');
    retry.type = 'button';
    retry.addEventListener('click', loadIncidents);
    empty.append(retry);
    console.error('Unable to load incidents:', error);
  } finally {
    scroller.setAttribute('aria-busy', 'false');
  }
}
scroller.addEventListener('scroll', updateEdges, { passive: true });
window.addEventListener('resize', updateEdges);
window.addEventListener('hashchange', revealHash);
new ResizeObserver(updateEdges).observe(list);
loadIncidents();
