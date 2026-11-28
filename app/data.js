// AngkaNusa data: real published figures for Indonesia, checked 28 Nov 2026.
// Every indicator carries its source and the year its latest value belongs to.
// Series are annual. Sources, in full, are listed on the Sources view and in
// each indicator's `source` field. No figure here is estimated by this site.

export const META = {
  country: 'Indonesia', capital: 'Jakarta', provinces: 38,
  areaKm2: '1,904,569', islands: '17,001', currency: 'Rupiah (IDR)',
  checked: '28 November 2026',
};

export const INDICATORS = [
  { slug:'population', name:'Population', category:'People', unit:'people', fmt:'int',
    latest:283487931, year:2024, source:'World Bank, World Development Indicators (SP.POP.TOTL), accessed 28 Nov 2026',
    note:'World\u2019s 4th most populous country. BPS mid-year estimates track the same total.',
    series:[[2019,272489381],[2020,274814866],[2021,276758053],[2022,278830529],[2023,281190067],[2024,283487931]] },
  { slug:'gdp', name:'GDP (current US$)', category:'Economy', unit:'US$', fmt:'bn',
    latest:1396301788462, year:2024, source:'World Bank, World Development Indicators (NY.GDP.MKTP.CD), accessed 28 Nov 2026',
    note:'BPS puts 2024 nominal GDP at Rp 22,139 trillion, about US$4,960 per person.',
    series:[[2019,1119099871350],[2020,1059054842698],[2021,1186509691087],[2022,1319101183380],[2023,1371166925750],[2024,1396301788462]] },
  { slug:'gdp-per-capita', name:'GDP per capita (current US$)', category:'Economy', unit:'US$', fmt:'usd',
    latest:4925.44, year:2024, source:'World Bank, World Development Indicators (NY.GDP.PCAP.CD), accessed 28 Nov 2026',
    note:'Upper-middle-income economy; GNI per capita (Atlas) was US$4,910 in 2024.',
    series:[[2019,4106.95],[2020,3853.70],[2021,4287.17],[2022,4730.83],[2023,4876.30],[2024,4925.44]] },
  { slug:'gdp-growth', name:'Real GDP growth', category:'Economy', unit:'% a year', fmt:'pct',
    latest:5.03, year:2024, source:'BPS \u2013 Statistics Indonesia, national accounts release for 2024, accessed 28 Nov 2026',
    note:'Growth held near 5% after the 2020 contraction of \u22122.07%.',
    series:[[2019,5.02],[2020,-2.07],[2021,3.69],[2022,5.31],[2023,5.05],[2024,5.03]] },
  { slug:'inflation', name:'Inflation (CPI, end of year)', category:'Economy', unit:'% a year', fmt:'pct',
    latest:1.57, year:2024, source:'BPS \u2013 Statistics Indonesia, consumer price index, December year-on-year, accessed 28 Nov 2026',
    note:'December year-on-year CPI. The 2024 average rate was about 2.3%.',
    series:[[2019,2.72],[2020,1.68],[2021,1.87],[2022,5.51],[2023,2.61],[2024,1.57]] },
  { slug:'unemployment', name:'Open unemployment rate', category:'Work', unit:'% of labour force', fmt:'pct',
    latest:4.91, year:2024, source:'BPS \u2013 Statistics Indonesia, National Labour Force Survey (Sakernas), August 2024, accessed 28 Nov 2026',
    note:'August Sakernas reading each year; down from 7.07% in August 2020.',
    series:[[2019,5.23],[2020,7.07],[2021,6.49],[2022,5.86],[2023,5.32],[2024,4.91]] },
  { slug:'poverty', name:'Below the national poverty line', category:'People', unit:'% of population', fmt:'pct',
    latest:8.57, year:2024, source:'BPS \u2013 Statistics Indonesia, poverty profile, September 2024, accessed 28 Nov 2026',
    note:'September reading; March 2024 was 9.03%. Poverty fell below 10% in 2018 and kept easing after 2020.',
    series:[[2019,9.22],[2020,10.19],[2021,9.71],[2022,9.57],[2023,9.36],[2024,8.57]] },
  { slug:'life-expectancy', name:'Life expectancy at birth', category:'Health', unit:'years', fmt:'dec',
    latest:71.3, year:2024, source:'World Bank, World Development Indicators (SP.DYN.LE00.IN), accessed 28 Nov 2026',
    note:'Women 73.3 years and men 69.0 years in 2023 (Destatis compilation of international sources).',
    series:[[2019,71.7],[2020,71.9],[2021,71.4],[2022,71.8],[2023,72.7],[2024,71.3]] },
  { slug:'literacy', name:'Adult literacy rate (15+)', category:'Education', unit:'% of adults', fmt:'pct',
    latest:96.0, year:2020, source:'World Bank, World Development Indicators (SE.ADT.LITR.ZS) / BPS survey, accessed 28 Nov 2026',
    note:'Latest published survey year is 2020: men 97.4%, women 94.6%. Youth literacy is higher still.',
    series:[[2000,84.0],[2010,92.6],[2015,95.2],[2018,95.7],[2020,96.0]] },
  { slug:'internet', name:'People using the internet', category:'Society', unit:'% of population', fmt:'pct',
    latest:72.8, year:2024, source:'World Bank, World Development Indicators (IT.NET.USER.ZS), ITU data, accessed 28 Nov 2026',
    note:'Up from under 1% in 2000. Mobile subscriptions were about 123 per 100 people in 2024.',
    series:[[2015,22.0],[2018,39.9],[2020,53.7],[2022,66.5],[2023,69.2],[2024,72.8]] },
  { slug:'urban', name:'Urban population share', category:'People', unit:'% of population', fmt:'pct',
    latest:58.6, year:2024, source:'World Bank, World Development Indicators (SP.URB.TOTL.IN.ZS), accessed 28 Nov 2026',
    note:'59.4% in 2025 on the same series. Java\u2019s cities hold most urban Indonesians.',
    series:[[2015,53.3],[2018,55.3],[2020,56.6],[2022,57.9],[2023,58.2],[2024,58.6]] },
  { slug:'fertility', name:'Fertility rate', category:'People', unit:'births per woman', fmt:'dec2',
    latest:2.12, year:2024, source:'World Bank, World Development Indicators (SP.DYN.TFRT.IN), accessed 28 Nov 2026',
    note:'Close to replacement level (2.1). 24.6% of the population was under 15 and 7.3% was 65+ in 2024.',
    series:[[2015,2.31],[2018,2.24],[2020,2.19],[2022,2.15],[2023,2.13],[2024,2.12]] },
  { slug:'hdi', name:'Human Development Index', category:'Society', unit:'index (0\u20131)', fmt:'dec3',
    latest:0.728, year:2023, source:'UNDP Human Development Report 2023/24, accessed 28 Nov 2026',
    note:'Classed as high human development.',
    series:[[2015,0.689],[2018,0.707],[2020,0.718],[2021,0.705],[2022,0.713],[2023,0.728]] },
  { slug:'gini', name:'Income inequality (Gini)', category:'Society', unit:'index (0\u20131)', fmt:'dec3',
    latest:0.379, year:2024, source:'BPS \u2013 Statistics Indonesia, Gini ratio, March 2024, accessed 28 Nov 2026',
    note:'March reading; 0 is perfect equality, 1 is maximum inequality.',
    series:[[2019,0.380],[2020,0.385],[2021,0.381],[2022,0.381],[2023,0.388],[2024,0.379]] },
  { slug:'electricity', name:'Access to electricity', category:'Society', unit:'% of population', fmt:'pct',
    latest:99.4, year:2023, source:'World Bank, World Development Indicators (EG.ELC.ACCS.ZS), accessed 28 Nov 2026',
    note:'Near-universal access; remote island grids are the remaining gap.',
    series:[[2015,97.6],[2018,98.8],[2020,99.2],[2021,99.3],[2022,99.3],[2023,99.4]] },
];

export const PROVINCES = [
  { name:'West Java', capital:'Bandung', region:'Java', pop:50345200, area:37045 },
  { name:'East Java', capital:'Surabaya', region:'Java', pop:41814500, area:47922 },
  { name:'Central Java', capital:'Semarang', region:'Java', pop:37892300, area:34337 },
  { name:'North Sumatra', capital:'Medan', region:'Sumatra', pop:15588500, area:72461 },
  { name:'Jakarta', capital:'Jakarta', region:'Java', pop:10684900, area:661 },
  { name:'Riau', capital:'Pekanbaru', region:'Sumatra', pop:6728100, area:89936 },
  { name:'West Sumatra', capital:'Padang', region:'Sumatra', pop:5836200, area:42120 },
  { name:'Aceh', capital:'Banda Aceh', region:'Sumatra', pop:5554800, area:56835 },
  { name:'Yogyakarta', capital:'Yogyakarta', region:'Java', pop:3759500, area:3171 },
  { name:'Jambi', capital:'Jambi', region:'Sumatra', pop:3724300, area:49027 },
];
// Province figures: BPS mid-2024 estimates as tabulated from BPS releases
// (population mid-2024, area km2), accessed 28 Nov 2026. These ten are the
// provinces whose mid-2024 figures were individually checked for this site;
// Indonesia has 38 provinces in all.

export const SECTORS = [
  { name:'Manufacturing', share:18.98 }, { name:'Wholesale & retail trade', share:13.07 },
  { name:'Agriculture, forestry & fishing', share:12.61 }, { name:'Construction', share:10.43 },
  { name:'Mining & quarrying', share:9.15 }, { name:'All other sectors', share:35.76 },
];
// Sector shares of 2024 GDP: BPS national accounts, accessed 28 Nov 2026.
