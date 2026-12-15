// Hulpfuncties voor de tijdreeksgrafiek (geen afhankelijkheden).

/** Leest een CSV met een kolom "time" (YYYY-MM-DD HH:MM:SS, UTC). Lege cellen worden null. */
export function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  const header = lines[0].split(",");
  const cols = Object.fromEntries(header.map((h) => [h, []]));
  const time = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split(",");
    const m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d):(\d\d)/.exec(cells[0]);
    if (!m) continue;
    time.push(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) / 1000);
    for (let j = 1; j < header.length; j++) {
      const v = cells[j];
      cols[header[j]].push(v === undefined || v === "" ? null : Number(v));
    }
  }
  return { time, cols };
}

export const hasData = (cols, key) => (cols[key] ?? []).some((v) => v !== null && !Number.isNaN(v));

/** Kiest de reeksen van een paneel: de gewone, of de uitwijkreeksen als die geen data hebben. */
export function pickSeries(panel, cols) {
  const main = panel.series.filter((s) => hasData(cols, s.key));
  if (main.length > 0) return { series: main, note: null };
  if (panel.fallback) {
    const alt = panel.fallback.series.filter((s) => hasData(cols, s.key));
    if (alt.length > 0) return { series: alt, note: panel.fallback.note };
  }
  return null;
}
