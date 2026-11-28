import { INDICATORS, PROVINCES, SECTORS, META } from './data.js';
import { lineChart, barChart, fmtVal } from './charts.js';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const cats = [...new Set(INDICATORS.map((i) => i.category))];
export function homePage() {
  const kpis = ['population','gdp','gdp-growth','unemployment','internet','life-expectancy'].map((s) => INDICATORS.find((i) => i.slug === s));
  const pop = INDICATORS[0], gdp = INDICATORS[1];
  return `<section class="hero"><h1>Indonesia in numbers</h1>
  <p class="lede">283.5 million people, 38 provinces, one archipelago of ${META.islands} islands \u2014 explored through ${INDICATORS.length} real, sourced indicators. Every figure names its source and year; nothing is placeholder.</p>
  <p class="meta">Capital ${META.capital} \u00b7 Area ${META.areaKm2} km\u00b2 \u00b7 Currency ${META.currency} \u00b7 Figures checked ${META.checked}</p></section>
  <section class="kpis">${kpis.map((i) => `<a class="kpi" href="#/indicator/${i.slug}"><span class="kpi-name">${esc(i.name)}</span><strong>${fmtVal(i.latest, i.fmt)}</strong><span class="kpi-year">${i.year} \u00b7 ${esc(i.unit)}</span></a>`).join('')}</section>
  <section class="panel"><h2>Population is still growing \u2014 past 283 million</h2>${lineChart(pop.series, pop.fmt)}<p class="src">Source: ${esc(pop.source)}</p></section>
  <section class="panel"><h2>A $1.40 trillion economy</h2>${lineChart(gdp.series, gdp.fmt, '#065f46')}<p class="src">Source: ${esc(gdp.source)}</p>
  <h3>What made GDP in 2024</h3>${barChart(SECTORS.map((s) => ({ name: s.name, value: s.share })), 36, (v) => v.toFixed(2) + '% of GDP')}
  <p class="src">Source: BPS \u2013 Statistics Indonesia, national accounts 2024, accessed ${META.checked}.</p></section>
  <section class="panel"><h2>Start exploring</h2><p><a class="cta" href="#/explore">Search all ${INDICATORS.length} indicators \u2192</a> &nbsp; <a class="cta" href="#/provinces">Provinces by population \u2192</a> &nbsp; <a class="cta" href="#/sources">Sources &amp; methods \u2192</a></p></section>`;
}
export function explorePage(list, state, count) {
  return `<section class="hero"><h1>Explore indicators</h1><p class="lede">Search by name, or filter by topic. Each result links to a full page with its trend chart, year-by-year table and source.</p></section>
  <form id="toolbar" class="toolbar"><label>Search <input id="q" type="search" placeholder="try: poverty, internet, gdp\u2026" value="${esc(state.query)}"></label>
  <label>Topic <select id="category"><option value="all">All topics</option>${cats.map((c) => `<option ${c === state.category ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
  <span class="count">${count} of ${INDICATORS.length} indicators</span></form>
  <section class="cards">${list.map((i) => `<a class="card" href="#/indicator/${i.slug}"><span class="card-cat">${esc(i.category)}</span><h2>${esc(i.name)}</h2><strong>${fmtVal(i.latest, i.fmt)}</strong><span>${i.year} \u00b7 ${esc(i.unit)}</span><p>${esc(i.note)}</p></a>`).join('') || '<p class="empty">No indicator matches \u2014 clear the search or pick another topic.</p>'}</section>`;
}
export function indicatorPage(i) {
  const rows = [...i.series].reverse().map(([y, v]) => `<tr><td>${y}</td><td>${fmtVal(v, i.fmt)}</td></tr>`).join('');
  const others = INDICATORS.filter((x) => x.category === i.category && x.slug !== i.slug).slice(0, 3);
  return `<p><a href="#/explore">\u2190 All indicators</a></p><article class="detail"><span class="card-cat">${esc(i.category)}</span>
  <h1>${esc(i.name)}</h1><p class="big">${fmtVal(i.latest, i.fmt)} <small>in ${i.year} \u00b7 ${esc(i.unit)}</small></p>
  <p>${esc(i.note)}</p>${lineChart(i.series, i.fmt)}
  <h2>Year by year</h2><table><thead><tr><th>Year</th><th>Value</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="src">Source: ${esc(i.source)}. Series as published; this site adds no estimates of its own.</p>
  ${others.length ? `<h2>More in ${esc(i.category)}</h2><p>${others.map((o) => `<a href="#/indicator/${o.slug}">${esc(o.name)} (${fmtVal(o.latest, o.fmt)}, ${o.year})</a>`).join(' \u00b7 ')}</p>` : ''}</article>`;
}
export function provincesPage() {
  const sorted = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const rows = sorted.map((p, n) => `<tr><td>${n + 1}</td><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.region)}</td><td>${p.pop.toLocaleString('en-US')}</td><td>${(p.pop / 283487931 * 100).toFixed(1)}%</td><td>${Math.round(p.pop / p.area).toLocaleString('en-US')}/km\u00b2</td></tr>`).join('');
  return `<section class="hero"><h1>Provinces by population</h1><p class="lede">Indonesia has ${META.provinces} provinces. These are the ten whose mid-2024 BPS figures were individually checked for this site \u2014 West Java alone, at 50.3 million, holds 17.8% of the nation and outnumbers most European countries.</p></section>
  <section class="panel"><h2>Population, mid-2024</h2>${barChart(sorted.map((p) => ({ name: p.name, value: p.pop })), sorted[0].pop, (v) => (v / 1e6).toFixed(1) + 'm')}</section>
  <section class="panel"><table><thead><tr><th>#</th><th>Province</th><th>Capital</th><th>Island group</th><th>Population</th><th>Share</th><th>Density</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="src">Source: BPS \u2013 Statistics Indonesia, mid-2024 population estimates and province areas, accessed ${META.checked}. Density is population divided by land area.</p></section>`;
}
export function sourcesPage() {
  const rows = INDICATORS.map((i) => `<tr><td><a href="#/indicator/${i.slug}">${esc(i.name)}</a></td><td>${fmtVal(i.latest, i.fmt)}</td><td>${i.year}</td><td>${esc(i.source)}</td></tr>`).join('');
  return `<section class="hero"><h1>Sources &amp; methods</h1><p class="lede">Every figure on AngkaNusa comes from a published official series \u2014 BPS (Statistics Indonesia), the World Bank\u2019s World Development Indicators, Bank Indonesia context, or UNDP \u2014 and was checked on ${META.checked}. Where sources differ slightly (for example GDP per capita: World Bank US$4,925 vs BPS US$4,960 for 2024), the indicator page says which series it follows and follows it consistently.</p></section>
  <section class="panel"><table><thead><tr><th>Indicator</th><th>Latest</th><th>Year</th><th>Source (accessed ${META.checked})</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="src">Province table: BPS mid-2024 estimates. GDP sector shares: BPS national accounts 2024. This is an independent educational site, not a BPS or government publication.</p></section>`;
}
export function missingPage() { return `<section class="hero"><h1>Not found</h1><p>That page does not exist. <a href="#/">Go to the overview</a> or <a href="#/explore">explore the indicators</a>.</p></section>`; }
