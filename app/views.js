// Views for AngkaNusa: each function returns the HTML for one route.
// The shell (header, nav, footer) lives in index.html; main.js drops the
// returned HTML into #app and wires the controls up afterwards.

import { CATEGORIES, INDICATORS, PROVINCES, SECTORS, changeOf, indicatorById, latestOf } from "./data.js";
import { barChart, indexedSeries, lineChart, multiLineChart, sparkline } from "./charts.js";

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatValue(entry, value) {
  switch (entry.kind) {
    case "count":
      return Math.round(value).toLocaleString("en-US");
    case "money":
      return "$" + (value / 1e12).toFixed(2) + " trillion";
    case "money2":
      return "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    case "percent":
      return value.toFixed(2) + "%";
    case "years":
      return value.toFixed(1) + " years";
    case "ratio":
      return value.toFixed(2);
    case "index":
      return value.toFixed(3);
    default:
      return String(value);
  }
}

function shortValue(entry, value) {
  if (entry.kind === "money") return "$" + (value / 1e12).toFixed(2) + "T";
  return formatValue(entry, value);
}

function changeChip(entry) {
  const change = changeOf(entry);
  if (change === null || entry.series.length < 2) return "";
  const first = entry.series[0][0];
  const sign = change >= 0 ? "+" : "−";
  const cls = change >= 0 ? "up" : "down";
  return `<span class="chip ${cls}">${sign}${Math.abs(change).toFixed(1)}% since ${first}</span>`;
}

function categoryName(id) {
  const found = CATEGORIES.find((entry) => entry.id === id);
  return found ? found.name : id;
}

function indicatorCard(entry) {
  const [year, value] = latestOf(entry);
  return `<article class="card">
    <a class="card-link" href="#/indicator/${entry.id}">
      <span class="card-cat">${escapeHtml(categoryName(entry.category))}</span>
      <h3>${escapeHtml(entry.name)}</h3>
      <p class="card-value">${escapeHtml(shortValue(entry, value))} <span class="card-year">(${year})</span></p>
      <p class="card-short">${escapeHtml(entry.short)}</p>
      ${sparkline(entry.series)}
      <span class="card-change">${changeChip(entry)}</span>
    </a>
  </article>`;
}

function statCard(entry) {
  const [year, value] = latestOf(entry);
  return `<div class="stat">
    <span class="stat-label">${escapeHtml(entry.name)}</span>
    <span class="stat-value">${escapeHtml(shortValue(entry, value))}</span>
    <span class="stat-meta">${year} · ${escapeHtml(entry.source.split("—")[0].trim())}</span>
    ${changeChip(entry)}
  </div>`;
}

export function overviewView() {
  const headline = ["population", "gdp", "growth", "poverty"].map((id) => indicatorById(id));
  const byCategory = CATEGORIES.map((cat) => ({
    cat,
    entries: INDICATORS.filter((entry) => entry.category === cat.id),
  }));
  const topProvinces = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  const sectorRows = SECTORS.map((sector) => ({ name: sector.name, value: sector.share }));
  const rest = 100 - SECTORS.reduce((sum, sector) => sum + sector.share, 0);
  sectorRows.push({ name: "All other sectors", value: Math.round(rest * 100) / 100 });

  let html = `<section class="hero">
    <h1>Indonesia in Numbers</h1>
    <p class="lede">Fifteen indicators that describe Indonesia — its people, its economy and its daily life — each with a trend, a table and a named source. Every figure was checked on 28 November 2026.</p>
    <div class="stats">${headline.map((entry) => statCard(entry)).join("")}</div>
  </section>`;

  for (const group of byCategory) {
    html += `<section class="section">
      <div class="section-head"><h2>${escapeHtml(group.cat.name)}</h2>
      <a class="more" href="#/explore">Explore all →</a></div>
      <div class="grid">${group.entries.map((entry) => indicatorCard(entry)).join("")}</div>
    </section>`;
  }

  html += `<section class="section two-col">
    <div>
      <h2>What drives the economy</h2>
      <p class="muted">Share of GDP by industry, 2024 (BPS). Manufacturing alone is nearly a fifth of the economy; the five largest sectors together are 63.9%.</p>
      ${barChart(sectorRows, { label: "GDP shares by industry, 2024", format: (value) => value.toFixed(2) + "%" })}
    </div>
    <div>
      <h2>Where people live</h2>
      <p class="muted">The five most populous provinces, mid-2024 (BPS). Java Barat alone holds about 50 million people — more than Spain.</p>
      <ol class="ranked">
        ${topProvinces.map((province, index) => `<li><span class="rank">${index + 1}</span> <a href="#/provinces">${escapeHtml(province.name)}</a> <span class="rank-num">${province.population.toLocaleString("en-US")}</span></li>`).join("")}
      </ol>
      <p><a class="more" href="#/provinces">All ten verified provinces →</a></p>
    </div>
  </section>`;

  html += `<section class="section note-box">
    <h2>About the numbers</h2>
    <p>Figures come from three publishers: <strong>BPS — Statistics Indonesia</strong>, the <strong>World Bank's World Development Indicators</strong> and <strong>UNDP</strong>. Where a publisher has not published a recent year — adult literacy stops at 2020, the HDI at 2023 — the site shows the gap instead of filling it. Read the full method on the <a href="#/sources">sources page</a>.</p>
  </section>`;
  return html;
}

export function exploreView(state) {
  const query = (state.query || "").trim().toLowerCase();
  let entries = INDICATORS.filter((entry) => {
    const haystack = (entry.name + " " + entry.short + " " + entry.about).toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesCategory = !state.category || entry.category === state.category;
    return matchesQuery && matchesCategory;
  });
  const sort = state.sort || "name";
  if (sort === "latest") {
    entries = [...entries].sort((a, b) => latestOf(b)[1] - latestOf(a)[1]);
  } else if (sort === "change") {
    entries = [...entries].sort((a, b) => Math.abs(changeOf(b) || 0) - Math.abs(changeOf(a) || 0));
  } else {
    entries = [...entries].sort((a, b) => a.name.localeCompare(b.name));
  }
  const options = CATEGORIES.map(
    (cat) => `<option value="${cat.id}"${state.category === cat.id ? " selected" : ""}>${escapeHtml(cat.name)}</option>`,
  ).join("");
  const countText = entries.length === 1 ? "1 indicator" : `${entries.length} indicators`;
  return `<section class="section">
    <h1>Explore indicators</h1>
    <p class="lede">Search all fifteen indicators, filter by theme, or sort by the size of their change since 2019.</p>
    <form class="controls" id="explore-form" onsubmit="return false">
      <label>Search <input id="q" type="search" value="${escapeHtml(state.query || "")}" placeholder="Try “poverty” or “internet”" autocomplete="off"></label>
      <label>Theme
        <select id="category">
          <option value="">All themes</option>
          ${options}
        </select>
      </label>
      <label>Sort by
        <select id="sort">
          <option value="name"${sort === "name" ? " selected" : ""}>Name</option>
          <option value="latest"${sort === "latest" ? " selected" : ""}>Latest value</option>
          <option value="change"${sort === "change" ? " selected" : ""}>Biggest change</option>
        </select>
      </label>
    </form>
    <p class="count" aria-live="polite">${countText}</p>
    ${entries.length ? `<div class="grid">${entries.map((entry) => indicatorCard(entry)).join("")}</div>` : `<p class="empty">No indicator matches that search. Try a different word — for example “growth”, “electricity” or “poverty”.</p>`}
  </section>`;
}

export function indicatorView(id, compareId) {
  const entry = indicatorById(id);
  if (!entry) return notFoundView("#/indicator/" + id);
  const [year, value] = latestOf(entry);
  const others = INDICATORS.filter((other) => other.id !== id && other.series.length > 1);
  const compareOptions = others
    .map((other) => `<option value="${other.id}"${compareId === other.id ? " selected" : ""}>${escapeHtml(other.name)}</option>`)
    .join("");
  const compareEntry = compareId ? indicatorById(compareId) : null;

  let compareBlock = "";
  if (compareEntry && compareEntry.series.length > 1) {
    const indexed = indexedSeries([
      { name: entry.name, color: "#1d4ed8", series: entry.series },
      { name: compareEntry.name, color: "#b45309", series: compareEntry.series },
    ]);
    compareBlock = `<section class="section">
      <h2>Compared with ${escapeHtml(compareEntry.name)}</h2>
      <p class="muted">Both series re-based to 100 in their first shared year, so indicators measured in different units can be read on one line.</p>
      ${multiLineChart(indexed)}
      <p class="legend"><span class="swatch" style="background:#1d4ed8"></span>${escapeHtml(entry.name)} <span class="swatch" style="background:#b45309"></span>${escapeHtml(compareEntry.name)}</p>
    </section>`;
  }

  let extraBlock = "";
  if (entry.extra) {
    extraBlock = entry.extra
      .map(
        (part) => `<section class="section">
          <h2>${escapeHtml(part.name)}</h2>
          <p class="muted">Source: ${escapeHtml(part.source)}</p>
          ${lineChart(part.series, { label: part.name, format: (v) => v.toFixed(1) + "%", valueLabel: (v) => v.toFixed(2) + "%" })}
          ${yearTable({ ...entry, series: part.series }, part)}
        </section>`,
      )
      .join("");
  }

  const chartBlock =
    entry.series.length > 1
      ? lineChart(entry.series, {
          label: entry.name + " trend",
          format: (v) => shortValue(entry, v),
          valueLabel: (v) => formatValue(entry, v),
        })
      : `<p class="empty">Only one year has been published for this indicator (${entry.series[0][0]}), so there is no trend to draw — the figure below is the whole series.</p>`;

  return `<section class="detail">
    <p class="crumbs"><a href="#/">Overview</a> / <a href="#/explore">${escapeHtml(categoryName(entry.category))}</a> / ${escapeHtml(entry.name)}</p>
    <h1>${escapeHtml(entry.name)}</h1>
    <p class="lede">${escapeHtml(entry.short)}</p>
    <div class="big-value">
      <span class="big-number">${escapeHtml(formatValue(entry, value))}</span>
      <span class="big-meta">latest value, ${year}</span>
      ${changeChip(entry)}
    </div>
    ${chartBlock}
    <p>${escapeHtml(entry.about)}</p>
    <form class="controls" id="compare-form" onsubmit="return false">
      <label>Compare with
        <select id="compare">
          <option value="">— pick an indicator —</option>
          ${compareOptions}
        </select>
      </label>
    </form>
    ${compareBlock}
    <h2>Year by year</h2>
    ${yearTable(entry)}
    ${extraBlock}
    <div class="source-box">
      <p><strong>Source:</strong> ${escapeHtml(entry.source)}</p>
      <p><strong>Method note:</strong> ${escapeHtml(entry.note)}</p>
      <p>Figures checked 28 November 2026. See the <a href="#/sources">sources &amp; methods page</a> for how every number was verified.</p>
    </div>
  </section>`;
}

function yearTable(entry, part) {
  const rows = entry.series
    .map(([year, value]) => {
      const shown = part ? value.toFixed(2) + "%" : formatValue(entry, value);
      return `<tr><th scope="row">${year}</th><td>${escapeHtml(shown)}</td></tr>`;
    })
    .join("");
  return `<table class="data-table"><thead><tr><th scope="col">Year</th><th scope="col">Value</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function provincesView(sortKey) {
  const key = sortKey || "population";
  const total = PROVINCES.reduce((sum, province) => sum + province.population, 0);
  const rows = PROVINCES.map((province) => ({
    ...province,
    density: province.population / province.area,
    share: (province.population / 283487931) * 100,
  }));
  const sorted = [...rows].sort((a, b) => {
    if (key === "name") return a.name.localeCompare(b.name);
    if (key === "area") return b.area - a.area;
    if (key === "density") return b.density - a.density;
    return b.population - a.population;
  });
  const barRows = [...rows]
    .sort((a, b) => b.population - a.population)
    .map((province) => ({ name: province.name, value: province.population }));
  const tableRows = sorted
    .map(
      (province) => `<tr>
        <td>${escapeHtml(province.name)}</td>
        <td>${escapeHtml(province.capital)}</td>
        <td>${escapeHtml(province.island)}</td>
        <td class="num">${province.population.toLocaleString("en-US")}</td>
        <td class="num">${province.area.toLocaleString("en-US", { maximumFractionDigits: 0 })} km²</td>
        <td class="num">${Math.round(province.density).toLocaleString("en-US")}</td>
        <td class="num">${province.share.toFixed(1)}%</td>
      </tr>`,
    )
    .join("");
  return `<section class="section">
    <h1>Provinces by population</h1>
    <p class="lede">The ten most populous provinces hold ${total.toLocaleString("en-US")} people — about ${(total / 283487931 * 100).toFixed(0)}% of Indonesia. These are the only provinces shown: their figures were verified one by one from BPS mid-2024 estimates, and the other 28 are left out rather than guessed.</p>
    ${barChart(barRows, { label: "Population of the ten largest provinces", format: (v) => (v / 1e6).toFixed(1) + "M" })}
    <form class="controls" id="province-sort" onsubmit="return false">
      <label>Sort by
        <select id="sort-provinces">
          <option value="population"${key === "population" ? " selected" : ""}>Population</option>
          <option value="name"${key === "name" ? " selected" : ""}>Name</option>
          <option value="area"${key === "area" ? " selected" : ""}>Area</option>
          <option value="density"${key === "density" ? " selected" : ""}>Density</option>
        </select>
      </label>
    </form>
    <table class="data-table wide">
      <thead><tr><th scope="col">Province</th><th scope="col">Capital</th><th scope="col">Island</th><th scope="col">Population (mid-2024)</th><th scope="col">Area</th><th scope="col">Density (/km²)</th><th scope="col">Share of Indonesia</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table>
    <p class="muted">Population: BPS mid-2024 estimates. Area: official BPS/Kemendagri figures. Density is population divided by area; share is against the 2024 national population of 283,487,931.</p>
  </section>`;
}

export function sourcesView() {
  const groups = [
    {
      publisher: "BPS — Statistics Indonesia",
      items: [
        "Real GDP growth, 2019–2024 — GDP release (5.03% in 2024)",
        "Inflation, 2019–2024 — Consumer Price Index, December year-on-year",
        "Open unemployment, 2019–2024 — Sakernas, August round (4.91% in 2024)",
        "Poverty rate, 2019–2024 — poverty profile, September round (8.57% in 2024)",
        "Gini ratio, 2019–2024 — September round (March for 2024)",
        "Provincial populations, mid-2024 — BPS provincial estimates",
        "GDP shares by industry, 2024 — national accounts (manufacturing 18.98%)",
      ],
    },
    {
      publisher: "World Bank — World Development Indicators",
      items: [
        "Population, 2019–2024 — SP.POP.TOTL, fetched from the World Bank API",
        "GDP and GDP per capita, 2019–2024 — NY.GDP.MKTP.CD, NY.GDP.PCAP.CD",
        "Life expectancy, 2019–2024 — SP.DYN.LE00.IN",
        "Adult literacy, 2020 — SE.ADT.LITR.ZS (latest published year)",
        "Internet users, 2019–2024 — IT.NET.USER.ZS (ITU data)",
        "Urban population, 2019–2024 — SP.URB.TOTL.IN.ZS",
        "Fertility and age structure, 2019–2024 — SP.DYN.TFRT.IN, SP.POP.0014.TO.ZS, SP.POP.65UP.TO.ZS",
        "Access to electricity, 2019–2024 — EG.ELC.ACCS.ZS",
      ],
    },
    {
      publisher: "UNDP — Human Development Report 2025",
      items: ["Human Development Index, 2019–2023 — 0.728 in 2023, ranked 113th of 193"],
    },
  ];
  return `<section class="section">
    <h1>Sources &amp; methods</h1>
    <p class="lede">Every figure on this site names its publisher and the year it describes. All of them were checked on 28 November 2026. Nothing here is estimated by this site.</p>
    ${groups.map((group) => `<h2>${escapeHtml(group.publisher)}</h2><ul class="source-list">${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`).join("")}
    <h2>How the site was built</h2>
    <ul class="source-list">
      <li>World Bank series were pulled from the World Bank API on 28 November 2026; where the API rate-limited a request, the series was completed from the same publisher's published tables — never from memory.</li>
      <li>BPS figures come from the releases named on each indicator page; where BPS publishes two rounds a year (poverty, Gini, unemployment), the site uses the round named there and says so.</li>
      <li>Short series are shown short: adult literacy has one published point (2020) and the HDI stops at 2023, so those pages carry no invented trend.</li>
      <li>The provinces table holds only the ten provinces whose mid-2024 figures were verified individually; the other 28 provinces are not shown.</li>
      <li>Density is computed as population divided by area; sector shares are BPS national-accounts shares for 2024.</li>
    </ul>
    <p class="muted">AngkaNusa runs entirely in the browser from static files — no accounts, no tracking, no network calls. The site's code and data are plain files you can read.</p>
  </section>`;
}

export function notFoundView(path) {
  return `<section class="section">
    <h1>Not found</h1>
    <p class="lede">There is no page at <code>${escapeHtml(path)}</code>.</p>
    <p><a href="#/">Back to the overview</a> or <a href="#/explore">explore the indicators</a>.</p>
  </section>`;
}
