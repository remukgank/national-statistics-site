// Tiny SVG chart builders for AngkaNusa. No libraries, no network —
// every chart is a string of inline SVG the page drops into the DOM.

function niceTicks(min, max, count) {
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  const raw = span / count;
  const power = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / power;
  const step = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = step * power;
  const ticks = [];
  for (let value = Math.ceil(min / size) * size; value <= max + 1e-9; value += size) {
    ticks.push(Math.round(value * 1e10) / 1e10);
  }
  return ticks;
}

function compactNumber(value) {
  const abs = Math.abs(value);
  if (abs >= 1e12) return (value / 1e12).toFixed(2) + "T";
  if (abs >= 1e9) return (value / 1e9).toFixed(2) + "B";
  if (abs >= 1e6) return (value / 1e6).toFixed(1) + "M";
  if (abs >= 1e3) return (value / 1e3).toFixed(1) + "K";
  return String(Math.round(value * 100) / 100);
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// A line chart for a [year, value] series. A one-point series is drawn
// as a single dot with a note instead of a line — there is no trend to show.
export function lineChart(series, options) {
  const opts = options || {};
  const width = opts.width || 720;
  const height = opts.height || 300;
  const color = opts.color || "#1d4ed8";
  const label = opts.label || "";
  const padLeft = 64;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;
  const values = series.map((point) => point[1]);
  const years = series.map((point) => point[0]);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= Math.abs(min) * 0.05 + 0.5;
    max += Math.abs(max) * 0.05 + 0.5;
  }
  const pad = (max - min) * 0.08;
  min -= pad;
  max += pad;
  const xFor = (index) =>
    series.length === 1
      ? padLeft + innerW / 2
      : padLeft + (index / (series.length - 1)) * innerW;
  const yFor = (value) => padTop + (1 - (value - min) / (max - min)) * innerH;
  const ticks = niceTicks(min, max, 4);
  const fmt = opts.format || ((value) => compactNumber(value));

  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(label)}" class="chart">`;
  for (const tick of ticks) {
    const y = yFor(tick);
    out += `<line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" class="grid"/>`;
    out += `<text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" class="tick">${escapeXml(fmt(tick))}</text>`;
  }
  years.forEach((year, index) => {
    const x = xFor(index);
    out += `<text x="${x}" y="${height - 8}" text-anchor="middle" class="tick">${year}</text>`;
  });
  if (series.length > 1) {
    const points = series.map((point, index) => `${xFor(index).toFixed(1)},${yFor(point[1]).toFixed(1)}`).join(" ");
    const area = `${padLeft},${padTop + innerH} ${points} ${xFor(series.length - 1).toFixed(1)},${padTop + innerH}`;
    out += `<polygon points="${area}" class="area" fill="${color}"/>`;
    out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  series.forEach((point, index) => {
    const x = xFor(index);
    const y = yFor(point[1]);
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"><title>${point[0]}: ${escapeXml(opts.valueLabel ? opts.valueLabel(point[1]) : String(point[1]))}</title></circle>`;
  });
  out += "</svg>";
  return out;
}

// Horizontal bars: rows of { name, value } with a label, a bar and a value.
export function barChart(rows, options) {
  const opts = options || {};
  const width = opts.width || 720;
  const rowHeight = opts.rowHeight || 34;
  const labelWidth = opts.labelWidth || 210;
  const valueWidth = 76;
  const height = rows.length * rowHeight + 8;
  const max = Math.max(...rows.map((row) => row.value));
  const fmt = opts.format || ((value) => compactNumber(value));
  const color = opts.color || "#0e7490";
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(opts.label || "bar chart")}" class="chart bars">`;
  rows.forEach((row, index) => {
    const y = 8 + index * rowHeight;
    const barW = Math.max(2, ((width - labelWidth - valueWidth - 12) * row.value) / max);
    const barY = y + 5;
    out += `<text x="0" y="${y + 17}" class="bar-label">${escapeXml(row.name)}</text>`;
    out += `<rect x="${labelWidth}" y="${barY}" width="${barW.toFixed(1)}" height="18" rx="3" fill="${row.color || color}"><title>${escapeXml(row.name)}: ${escapeXml(fmt(row.value))}</title></rect>`;
    out += `<text x="${labelWidth + barW + 8}" y="${y + 17}" class="bar-value">${escapeXml(fmt(row.value))}</text>`;
  });
  out += "</svg>";
  return out;
}

// A small inline sparkline for the overview cards.
export function sparkline(series, options) {
  const opts = options || {};
  const width = opts.width || 200;
  const height = opts.height || 48;
  const color = opts.color || "#1d4ed8";
  const values = series.map((point) => point[1]);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const xFor = (index) =>
    series.length === 1 ? width / 2 : (index / (series.length - 1)) * width;
  const yFor = (value) => 4 + (1 - (value - min) / (max - min)) * (height - 8);
  if (series.length === 1) {
    return `<svg viewBox="0 0 ${width} ${height}" class="spark" aria-hidden="true"><circle cx="${(width / 2).toFixed(1)}" cy="${yFor(values[0]).toFixed(1)}" r="4" fill="${color}"/></svg>`;
  }
  const points = series.map((point, index) => `${xFor(index).toFixed(1)},${yFor(point[1]).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 ${width} ${height}" class="spark" aria-hidden="true"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}

// Re-base several series to 100 at their first shared year, for comparing
// indicators measured in different units on one chart.
export function indexedSeries(list) {
  const firstYear = Math.max(...list.map((entry) => entry.series[0][0]));
  const lastYear = Math.min(...list.map((entry) => entry.series[entry.series.length - 1][0]));
  return list.map((entry) => {
    const base = entry.series.find((point) => point[0] === firstYear);
    const baseValue = base ? base[1] : entry.series[0][1];
    const points = entry.series
      .filter((point) => point[0] >= firstYear && point[0] <= lastYear)
      .map((point) => [point[0], (point[1] / baseValue) * 100]);
    return { name: entry.name, color: entry.color, series: points };
  });
}

export function multiLineChart(indexed, options) {
  const opts = options || {};
  const width = opts.width || 720;
  const height = opts.height || 300;
  const padLeft = 64;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;
  const all = indexed.flatMap((entry) => entry.series.map((point) => point[1]));
  let min = Math.min(...all);
  let max = Math.max(...all);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const pad = (max - min) * 0.08;
  min -= pad;
  max += pad;
  const years = indexed[0].series.map((point) => point[0]);
  const xFor = (index) =>
    years.length === 1 ? padLeft + innerW / 2 : padLeft + (index / (years.length - 1)) * innerW;
  const yFor = (value) => padTop + (1 - (value - min) / (max - min)) * innerH;
  const ticks = niceTicks(min, max, 4);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Indexed comparison chart" class="chart">`;
  for (const tick of ticks) {
    const y = yFor(tick);
    out += `<line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" class="grid"/>`;
    out += `<text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" class="tick">${Math.round(tick)}</text>`;
  }
  years.forEach((year, index) => {
    out += `<text x="${xFor(index)}" y="${height - 8}" text-anchor="middle" class="tick">${year}</text>`;
  });
  for (const entry of indexed) {
    const points = entry.series.map((point, index) => `${xFor(index).toFixed(1)},${yFor(point[1]).toFixed(1)}`).join(" ");
    out += `<polyline points="${points}" fill="none" stroke="${entry.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    entry.series.forEach((point, index) => {
      out += `<circle cx="${xFor(index).toFixed(1)}" cy="${yFor(point[1]).toFixed(1)}" r="3.5" fill="#fff" stroke="${entry.color}" stroke-width="2"><title>${escapeXml(entry.name)} ${point[0]}: ${point[1].toFixed(1)}</title></circle>`;
    });
  }
  out += "</svg>";
  return out;
}
