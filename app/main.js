// AngkaNusa: a static national statistics site for Indonesia. Data lives in
// data.js, charts are built in charts.js, pages in views.js; no network use.
//   #/  overview   #/explore  search & filter   #/indicator/<slug>  detail
//   #/provinces    provinces   #/sources  sources & methods
import { INDICATORS } from './data.js';
import { homePage, explorePage, indicatorPage, provincesPage, sourcesPage, missingPage } from './views.js';
const app = document.getElementById('app');
const state = { query: '', category: 'all' };
function renderExplore() {
  const q = state.query.toLowerCase();
  const list = INDICATORS.filter((i) => (state.category === 'all' || i.category === state.category) && (!q || (i.name + ' ' + i.category + ' ' + i.note).toLowerCase().includes(q)));
  app.innerHTML = explorePage(list, state, list.length);
  document.title = 'Explore indicators | AngkaNusa \u2014 Indonesia in Numbers';
  const input = app.querySelector('#q');
  const sync = () => { state.query = input.value; state.category = app.querySelector('#category').value; renderExplore(); const n = app.querySelector('#q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
  input.addEventListener('input', sync);
  app.querySelector('#category').addEventListener('change', sync);
  app.querySelector('#toolbar').addEventListener('submit', (e) => e.preventDefault());
}
function render() {
  window.__shotReady = false;
  const h = location.hash || '#/';
  const m = h.match(/^#\/indicator\/([^/?]+)/);
  if (m) { const f = INDICATORS.find((i) => i.slug === decodeURIComponent(m[1])); app.innerHTML = f ? indicatorPage(f) : missingPage(); document.title = (f ? f.name : 'Not found') + ' | AngkaNusa'; }
  else if (h.startsWith('#/explore')) renderExplore();
  else if (h.startsWith('#/provinces')) { app.innerHTML = provincesPage(); document.title = 'Provinces | AngkaNusa'; }
  else if (h.startsWith('#/sources')) { app.innerHTML = sourcesPage(); document.title = 'Sources | AngkaNusa'; }
  else if (h === '#/' || h === '#') { app.innerHTML = homePage(); document.title = 'AngkaNusa \u2014 Indonesia in Numbers'; }
  else app.innerHTML = missingPage();
  if (!h.startsWith('#/explore')) window.scrollTo(0, 0);
  window.__shotReady = true;
}
window.addEventListener('hashchange', render);
render();
