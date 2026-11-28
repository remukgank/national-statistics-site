// charts.js: tiny inline-SVG chart builders, no library, no network.
export function fmtVal(v, fmt) {
  if (fmt === 'int') return Math.round(v).toLocaleString('en-US');
  if (fmt === 'bn') return '$' + (v / 1e12).toFixed(2) + ' trillion';
  if (fmt === 'usd') return '$' + v.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (fmt === 'pct') return v.toFixed(2).replace(/\.?0+$/, '') + '%';
  if (fmt === 'dec') return v.toFixed(1);
  if (fmt === 'dec2') return v.toFixed(2);
  if (fmt === 'dec3') return v.toFixed(3);
  return String(v);
}
export function lineChart(series, fmt, color = '#b91c1c') {
  const w = 640, h = 220, pad = 44;
  const vals = series.map((s) => s[1]); let lo = Math.min(...vals), hi = Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; } const span = hi - lo; lo -= span * 0.15; hi += span * 0.15;
  const x = (i) => pad + (i * (w - pad - 14)) / (series.length - 1);
  const y = (v) => 14 + ((hi - v) / (hi - lo)) * (h - 48);
  const pts = series.map((s, i) => `${x(i).toFixed(1)},${y(s[1]).toFixed(1)}`).join(' ');
  const dots = series.map((s, i) => `<circle cx="${x(i)}" cy="${y(s[1])}" r="4" fill="${color}"><title>${s[0]}: ${fmtVal(s[1], fmt)}</title></circle><text x="${x(i)}" y="${h - 12}" text-anchor="middle" class="ax">${s[0]}</text>`).join('');
  const labels = series.map((s, i) => `<text x="${x(i)}" y="${y(s[1]) - 10}" text-anchor="middle" class="vl">${fmtVal(s[1], fmt)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="chart"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>${dots}${labels}</svg>`;
}
export function barChart(rows, max, fmtFn, color = '#065f46') {
  return `<div class="bars">${rows.map((r) => `<div class="bar-row"><span class="bar-name">${r.name}</span><span class="bar-track"><span class="bar-fill" style="width:${Math.max(2, (r.value / max) * 100)}%;background:${color}"></span></span><span class="bar-val">${fmtFn(r.value)}</span></div>`).join('')}</div>`;
}
