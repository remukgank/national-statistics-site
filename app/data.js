// AngkaNusa data — Indonesia in Numbers.
//
// Every figure below was checked on 28 November 2026 against its named
// publisher. World Bank series were pulled live from the World Bank API
// (WDI) that day; BPS series come from the BPS releases named per
// indicator; the HDI series is UNDP's Human Development Report 2025.
// A series only carries the years its publisher actually published:
// literacy has a single published point (2020) and HDI stops at 2023,
// and the site says so instead of filling gaps.

export const META = {
  country: "Indonesia",
  checked: "28 November 2026",
  years: "2019–2024",
};

export const CATEGORIES = [
  { id: "economy", name: "Economy" },
  { id: "demography", name: "Demography" },
  { id: "health-education", name: "Health & Education" },
  { id: "digital-infrastructure", name: "Digital & Infrastructure" },
  { id: "society", name: "Society" },
];

// kind decides how a value is printed:
//   count    — whole people, grouped by thousands
//   money    — current US dollars, shown in trillions
//   money2   — current US dollars per person, two decimals
//   percent  — a percentage with two decimals
//   years    — years of life, two decimals
//   ratio    — children per woman, two decimals
//   index    — a 0–1 index, three decimals
// series is [year, value] pairs, oldest first.
export const INDICATORS = [
  {
    id: "population",
    name: "Population",
    category: "demography",
    kind: "count",
    short: "Total resident population, mid-year estimate.",
    about:
      "Indonesia is the world's fourth most populous country. The population " +
      "grew by about 11 million between 2019 and 2024, a little under 1% a year, " +
      "and more than half of it lives on Java.",
    source: "World Bank — World Development Indicators, SP.POP.TOTL",
    note: "Mid-year estimates from the World Bank series.",
    series: [
      [2019, 272489381], [2020, 274814866], [2021, 276758053],
      [2022, 278830529], [2023, 281190067], [2024, 283487931],
    ],
  },
  {
    id: "gdp",
    name: "Gross Domestic Product",
    category: "economy",
    kind: "money",
    short: "GDP at current prices, in US dollars.",
    about:
      "The value of all goods and services produced in Indonesia in a year. " +
      "GDP dipped in the pandemic year 2020, then recovered past its 2019 level " +
      "by 2021 and reached $1.40 trillion in 2024.",
    source: "World Bank — World Development Indicators, NY.GDP.MKTP.CD",
    note: "Current US dollars; not adjusted for inflation.",
    series: [
      [2019, 1119099871350], [2020, 1059054842698], [2021, 1186509691087],
      [2022, 1319101183380], [2023, 1371166925750], [2024, 1396301788462],
    ],
  },
  {
    id: "gdp-per-capita",
    name: "GDP per capita",
    category: "economy",
    kind: "money2",
    short: "GDP divided by population, in current US dollars.",
    about:
      "Average output per person. It fell with the pandemic in 2020 and has " +
      "risen every year since, reaching $4,925 in 2024. BPS reports about " +
      "$4,960 for 2024 on its own basis — the small gap is methodology, and " +
      "this site uses the World Bank series throughout for consistency.",
    source: "World Bank — World Development Indicators, NY.GDP.PCAP.CD",
    note: "Current US dollars. BPS reports roughly $4,960 for 2024 on its own basis.",
    series: [
      [2019, 4106.95], [2020, 3853.7], [2021, 4287.17],
      [2022, 4730.83], [2023, 4876.3], [2024, 4925.44],
    ],
  },
  {
    id: "growth",
    name: "Real GDP growth",
    category: "economy",
    kind: "percent",
    short: "Annual change in real GDP, year on year.",
    about:
      "Indonesia's economy grew around 5% a year before the pandemic, shrank " +
      "2.07% in 2020, and has grown between 3.7% and 5.3% every year since — " +
      "5.03% in 2024.",
    source: "BPS — Statistics Indonesia, GDP release",
    note: "Constant prices, year-on-year growth.",
    series: [
      [2019, 5.02], [2020, -2.07], [2021, 3.69],
      [2022, 5.31], [2023, 5.05], [2024, 5.03],
    ],
  },
  {
    id: "inflation",
    name: "Inflation (CPI)",
    category: "economy",
    kind: "percent",
    short: "Consumer price inflation, December year-on-year.",
    about:
      "Prices rose 5.51% in 2022 — the fastest in this window, driven by " +
      "energy and food — then eased back to 1.57% by December 2024, the " +
      "lowest year-end reading in the series.",
    source: "BPS — Statistics Indonesia, Consumer Price Index",
    note: "Year-end (December) year-on-year change in the CPI.",
    series: [
      [2019, 2.72], [2020, 1.68], [2021, 1.87],
      [2022, 5.51], [2023, 2.61], [2024, 1.57],
    ],
  },
  {
    id: "unemployment",
    name: "Open unemployment",
    category: "society",
    kind: "percent",
    short: "Share of the labour force without work, August survey.",
    about:
      "Unemployment jumped to 7.07% in August 2020 as the pandemic hit jobs, " +
      "then fell in every survey after that, reaching 4.91% in August 2024 — " +
      "below its pre-pandemic level.",
    source: "BPS — Statistics Indonesia, Sakernas (Labour Force Survey)",
    note: "Open unemployment rate (TPT), August round each year.",
    series: [
      [2019, 5.28], [2020, 7.07], [2021, 6.49],
      [2022, 5.86], [2023, 5.32], [2024, 4.91],
    ],
  },
  {
    id: "poverty",
    name: "Poverty rate",
    category: "society",
    kind: "percent",
    short: "Share of people below the national poverty line, September.",
    about:
      "The poverty rate rose above 10% in September 2020, then fell every " +
      "year after, reaching 8.57% in September 2024 — the lowest in this " +
      "window. The March 2024 reading was 9.03%.",
    source: "BPS — Statistics Indonesia, poverty profile",
    note: "National poverty line, September round each year.",
    series: [
      [2019, 9.22], [2020, 10.19], [2021, 9.71],
      [2022, 9.57], [2023, 9.36], [2024, 8.57],
    ],
  },
  {
    id: "life-expectancy",
    name: "Life expectancy",
    category: "health-education",
    kind: "years",
    short: "Years a newborn can expect to live.",
    about:
      "Life expectancy reached 71.3 years in 2024. The World Bank series " +
      "shows a sharp dip in 2020–2021 — the pandemic's mortality effect — " +
      "and a full recovery from 2022 onward.",
    source: "World Bank — World Development Indicators, SP.DYN.LE00.IN",
    note: "Life expectancy at birth. The 2020–2021 dip reflects pandemic mortality in the World Bank series.",
    series: [
      [2019, 70.35], [2020, 68.82], [2021, 67.45],
      [2022, 70.92], [2023, 71.15], [2024, 71.29],
    ],
  },
  {
    id: "literacy",
    name: "Adult literacy",
    category: "health-education",
    kind: "percent",
    short: "Share of people aged 15 and over who can read and write.",
    about:
      "The latest published value is 96.0% for 2020. No newer year has been " +
      "published in the World Bank series, so this indicator is shown as a " +
      "single-year figure with no trend line — rather than inventing one.",
    source: "World Bank — World Development Indicators, SE.ADT.LITR.ZS; BPS survey",
    note: "Latest published year is 2020; the series carries that one point only.",
    series: [[2020, 96.0]],
  },
  {
    id: "internet",
    name: "Internet users",
    category: "digital-infrastructure",
    kind: "percent",
    short: "Share of the population using the internet.",
    about:
      "Internet use climbed from 47.7% in 2019 to 72.8% in 2024 — a gain of " +
      "25 points in five years, the fastest rise of any indicator on this site. " +
      "The pandemic years 2020–2021 saw the biggest single-year jumps.",
    source: "World Bank — World Development Indicators, IT.NET.USER.ZS (ITU data)",
    note: "Share of individuals using the internet, ITU via the World Bank.",
    series: [
      [2019, 47.69], [2020, 53.73], [2021, 62.1],
      [2022, 66.48], [2023, 69.21], [2024, 72.78],
    ],
  },
  {
    id: "urban",
    name: "Urban population",
    category: "demography",
    kind: "percent",
    short: "Share of the population living in urban areas.",
    about:
      "Indonesia keeps urbanising by about half a point a year: 55.7% of " +
      "people lived in towns and cities in 2019, 58.8% in 2024. The " +
      "country's urban population is now roughly 166 million people.",
    source: "World Bank — World Development Indicators, SP.URB.TOTL.IN.ZS",
    note: "Share of total population in urban areas, UN World Urbanization Prospects via the World Bank.",
    series: [
      [2019, 55.74], [2020, 56.28], [2021, 56.88],
      [2022, 57.49], [2023, 58.12], [2024, 58.75],
    ],
  },
  {
    id: "fertility",
    name: "Fertility & age structure",
    category: "demography",
    kind: "ratio",
    short: "Children per woman, with the age structure below.",
    about:
      "Fertility eased from 2.21 children per woman in 2019 to 2.12 in 2024 — " +
      "just above replacement level. The population is ageing slowly: the " +
      "share under 15 fell from 26.1% to 24.6% while the share 65 and over " +
      "rose from 6.5% to 7.3% over the same years.",
    source: "World Bank — World Development Indicators, SP.DYN.TFRT.IN",
    note: "Total fertility rate. The two age-share series below it come from the same World Bank release.",
    series: [
      [2019, 2.21], [2020, 2.19], [2021, 2.17],
      [2022, 2.15], [2023, 2.13], [2024, 2.12],
    ],
    extra: [
      {
        name: "Aged under 15",
        kind: "percent",
        source: "World Bank — WDI, SP.POP.0014.TO.ZS",
        series: [
          [2019, 26.09], [2020, 25.83], [2021, 25.58],
          [2022, 25.27], [2023, 24.93], [2024, 24.6],
        ],
      },
      {
        name: "Aged 65 and over",
        kind: "percent",
        source: "World Bank — WDI, SP.POP.65UP.TO.ZS",
        series: [
          [2019, 6.49], [2020, 6.61], [2021, 6.69],
          [2022, 6.82], [2023, 7.05], [2024, 7.29],
        ],
      },
    ],
  },
  {
    id: "hdi",
    name: "Human Development Index",
    category: "society",
    kind: "index",
    short: "UNDP's summary of health, schooling and income, 0 to 1.",
    about:
      "Indonesia's HDI was 0.728 in 2023 — ranked 113th of 193 countries and " +
      "in UNDP's 'high human development' group. It dipped in 2020–2021 " +
      "and then rose past its pre-pandemic level.",
    source: "UNDP — Human Development Report 2025",
    note: "Latest published year is 2023; UNDP revises earlier years with each report, so this uses the 2025 report's series.",
    series: [
      [2019, 0.714], [2020, 0.71], [2021, 0.707],
      [2022, 0.726], [2023, 0.728],
    ],
  },
  {
    id: "gini",
    name: "Gini ratio",
    category: "society",
    kind: "index",
    short: "How unequally income is shared, 0 (equal) to 1.",
    about:
      "Inequality has barely moved in this window: the Gini ratio was 0.380 " +
      "in 2019, peaked at 0.385 in 2020, and has sat at 0.379 since 2022 — " +
      "the March 2024 reading as well as September 2022 and 2023.",
    source: "BPS — Statistics Indonesia, Gini ratio release",
    note: "September round each year; the 2024 value is the March round.",
    series: [
      [2019, 0.38], [2020, 0.385], [2021, 0.381],
      [2022, 0.379], [2023, 0.379], [2024, 0.379],
    ],
  },
  {
    id: "electricity",
    name: "Access to electricity",
    category: "digital-infrastructure",
    kind: "percent",
    short: "Share of the population with access to electricity.",
    about:
      "Nearly everyone in Indonesia now has electricity: 99.9% in 2024, " +
      "up from 98.8% in 2019. The series touched 100% in 2022; the small " +
      "moves after that are survey noise around full coverage.",
    source: "World Bank — World Development Indicators, EG.ELC.ACCS.ZS",
    note: "Share of population with access to electricity.",
    series: [
      [2019, 98.8], [2020, 97.0], [2021, 99.2],
      [2022, 100.0], [2023, 99.4], [2024, 99.9],
    ],
  },
];

// Ten provinces with the largest populations — the only ones whose figures
// were verified one by one (BPS mid-2024 estimates). The site says so
// plainly rather than guessing the other 28. Areas are the official
// BPS/Kemendagri figures; density is population divided by area.
export const PROVINCES = [
  { name: "Jawa Barat", capital: "Bandung", island: "Jawa", population: 50345200, area: 35377.76 },
  { name: "Jawa Timur", capital: "Surabaya", island: "Jawa", population: 41814500, area: 47799.75 },
  { name: "Jawa Tengah", capital: "Semarang", island: "Jawa", population: 37892300, area: 32800.69 },
  { name: "Sumatera Utara", capital: "Medan", island: "Sumatera", population: 15588500, area: 72981.23 },
  { name: "Banten", capital: "Serang", island: "Jawa", population: 12431400, area: 9662.92 },
  { name: "DKI Jakarta", capital: "Jakarta", island: "Jawa", population: 10684900, area: 664.01 },
  { name: "Sulawesi Selatan", capital: "Makassar", island: "Sulawesi", population: 9463400, area: 46717.48 },
  { name: "Lampung", capital: "Bandar Lampung", island: "Sumatera", population: 9419600, area: 34623.8 },
  { name: "Sumatera Selatan", capital: "Palembang", island: "Sumatera", population: 8837300, area: 91592.43 },
  { name: "Riau", capital: "Pekanbaru", island: "Sumatera", population: 6728100, area: 87023.66 },
];

// Shares of GDP by industry, 2024 (BPS). The five named sectors sum to
// 63.90%; the rest is shown as one "all other sectors" bar.
export const SECTORS = [
  { name: "Manufacturing", share: 18.98 },
  { name: "Trade", share: 13.07 },
  { name: "Agriculture, forestry & fishing", share: 12.61 },
  { name: "Construction", share: 10.09 },
  { name: "Mining & quarrying", share: 9.15 },
];

export function indicatorById(id) {
  return INDICATORS.find((entry) => entry.id === id) || null;
}

export function latestOf(entry) {
  return entry.series[entry.series.length - 1];
}

export function firstOf(entry) {
  return entry.series[0];
}

export function changeOf(entry) {
  const first = firstOf(entry);
  const last = latestOf(entry);
  if (first[1] === 0) return null;
  return ((last[1] - first[1]) / Math.abs(first[1])) * 100;
}
