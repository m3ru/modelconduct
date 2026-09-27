const day = value => Date.parse(`${value}T00:00:00Z`) / 86400000;
export function occurrenceBins(items) {
  const counts = new Map(); let uncertain = 0;
  for (const item of items) {
    const r = item.occurred_ranges[0];
    if (!r.start || r.start.slice(0, 7) !== r.end.slice(0, 7)) { uncertain++; continue; }
    const month = Number(r.start.slice(5, 7));
    const quarter = Math.floor((month - 1) / 3);
    const key = `${r.start.slice(0, 4)}-${quarter}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const periods = [...counts.keys()].sort(); const bins = [];
  if (periods.length) {
    const [year, quarter] = periods[0].split('-').map(Number);
    let date = new Date(Date.UTC(year, quarter * 3, 1));
    while (`${date.getUTCFullYear()}-${Math.floor(date.getUTCMonth() / 3)}` <= periods.at(-1)) {
      const year = date.getUTCFullYear(), quarter = Math.floor(date.getUTCMonth() / 3);
      const key = `${year}-${quarter}`;
      bins.push({label: `Q${quarter + 1} ’${String(year).slice(-2)}`, count: counts.get(key) || 0});
      date.setUTCMonth(date.getUTCMonth() + 3);
    }
  }
  return {bins, uncertain};
}
export function delayBins(items) {
  const limits = [0, 7, 30, 90, 180, 365, Infinity];
  const bins = ['Same day', '1–7 days', '8–30 days', '1–3 months', '3–6 months', '6–12 months', 'Over a year'].map(label => ({label, count: 0}));
  let uncertain = 0;
  for (const item of items) {
    const r = item.occurred_ranges[0], d = item.disclosed_range;
    if (!r.start || !d) { uncertain++; continue; }
    const low = day(d.start) - day(r.end), high = day(d.end) - day(r.start);
    const a = limits.findIndex(n => low <= n), b = limits.findIndex(n => high <= n);
    if (low < 0 || a !== b) uncertain++; else bins[a].count++;
  }
  return {bins, uncertain};
}
