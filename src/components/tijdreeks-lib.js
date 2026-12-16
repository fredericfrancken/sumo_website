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

// ---- Heatmaps (profielen en grootteverdelingen) ----

/** Zoekt kolommen met naam <prefix><getal> (bv. East1.9) en geeft per niveau het gemiddelde van de prefixen. */
export function heatData(time, cols, prefixes) {
  const levels = new Map(); // getalwaarde -> lijst met kolomnamen
  for (const key of Object.keys(cols)) {
    for (const p of prefixes) {
      if (!key.startsWith(p)) continue;
      const rest = key.slice(p.length);
      if (rest === "" || !Number.isFinite(Number(rest))) continue;
      const v = Number(rest);
      if (!levels.has(v)) levels.set(v, []);
      levels.get(v).push(key);
    }
  }
  const values = [...levels.keys()].sort((a, b) => a - b);
  if (values.length < 2 || time.length < 2) return null;
  const diffs = time.slice(1).map((t, i) => t - time[i]).filter((d) => d > 0).sort((a, b) => a - b);
  const dt = diffs[Math.floor(diffs.length / 2)];
  const t0 = time[0];
  const nCols = Math.round((time[time.length - 1] - t0) / dt) + 1;
  const grid = values.map(() => new Float64Array(nCols).fill(NaN));
  let any = false;
  values.forEach((lev, r) => {
    const keys = levels.get(lev);
    for (let i = 0; i < time.length; i++) {
      let sum = 0, n = 0;
      for (const k of keys) {
        const v = cols[k][i];
        if (v !== null && !Number.isNaN(v)) { sum += v; n++; }
      }
      if (n > 0) { grid[r][Math.round((time[i] - t0) / dt)] = sum / n; any = true; }
    }
  });
  return any ? { values, grid, dt, t0, nCols } : null;
}

/** Percentielbereik (bv. 2-98 %) over alle waarden, tegen uitschieters. */
export function percentileRange(grid, lo = 0.02, hi = 0.98) {
  const all = [];
  for (const row of grid) for (const v of row) if (!Number.isNaN(v)) all.push(v);
  all.sort((a, b) => a - b);
  return [all[Math.floor(lo * (all.length - 1))], all[Math.floor(hi * (all.length - 1))]];
}

const STOPS = {
  sequential: ["#440154", "#3b528b", "#21918c", "#5ec962", "#fde725"],
  diverging: ["#2166ac", "#67a9cf", "#f7f7f7", "#ef8a62", "#b2182b"],
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Kleurentabel met 256 kleuren (RGB). */
export function makeLut(scale) {
  const stops = (STOPS[scale] ?? STOPS.sequential).map(hex);
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const x = (i / 255) * (stops.length - 1);
    const a = Math.min(Math.floor(x), stops.length - 2);
    const f = x - a;
    for (let c = 0; c < 3; c++) lut[i * 3 + c] = stops[a][c] + (stops[a + 1][c] - stops[a][c]) * f;
  }
  return lut;
}

/** RGBA-pixels: breedte nCols, hoogte = aantal niveaus (rij 0 = laagste niveau). */
export function buildRgba(heat, lut, vmin, vmax, log = false) {
  const h = heat.values.length;
  const px = new Uint8ClampedArray(heat.nCols * h * 4);
  const f = (v) => (log ? Math.log(Math.max(v, 1e-12)) : v);
  const a = f(vmin), span = f(vmax) - a || 1;
  heat.grid.forEach((row, r) => {
    for (let c = 0; c < heat.nCols; c++) {
      const v = row[c];
      if (Number.isNaN(v)) continue;
      const idx = Math.max(0, Math.min(255, Math.round(((f(v) - a) / span) * 255)));
      const o = (r * heat.nCols + c) * 4;
      px[o] = lut[idx * 3]; px[o + 1] = lut[idx * 3 + 1]; px[o + 2] = lut[idx * 3 + 2]; px[o + 3] = 255;
    }
  });
  return px;
}

/** Celgrenzen tussen niveaus (rekenkundig of meetkundig). */
export function edges(values, log = false) {
  const m = (a, b) => (log ? Math.sqrt(a * b) : (a + b) / 2);
  const e = [];
  for (let i = 1; i < values.length; i++) e.push(m(values[i - 1], values[i]));
  const first = log ? values[0] * values[0] / e[0] : 2 * values[0] - e[0];
  const n = values.length;
  const last = log ? values[n - 1] * values[n - 1] / e[e.length - 1] : 2 * values[n - 1] - e[e.length - 1];
  return [first, ...e, last];
}

/** Beperkt een tabel tot het tijdvenster [from, to] (seconden sinds 1970, UTC). null = geen grens. */
export function trimTable(table, from, to) {
  if (from == null && to == null) return table;
  const keep = [];
  table.time.forEach((t, i) => { if ((from == null || t >= from) && (to == null || t <= to)) keep.push(i); });
  const cols = {};
  for (const k of Object.keys(table.cols)) cols[k] = keep.map((i) => table.cols[k][i]);
  return { time: keep.map((i) => table.time[i]), cols };
}

/** Houdt alleen de niveaus tussen min en max over (bv. niveaus onder de bodem zijn echo's). */
export function limitLevels(heat, min = -Infinity, max = Infinity) {
  const idx = heat.values.map((_, i) => i).filter((i) => heat.values[i] >= min && heat.values[i] <= max);
  if (idx.length < 2) return null;
  return { ...heat, values: idx.map((i) => heat.values[i]), grid: idx.map((i) => heat.grid[i]) };
}
