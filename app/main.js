// AngkaNusa router: reads the hash, renders the matching view into #app,
// and wires the controls on the page it just drew. Everything runs in the
// browser from these static files; no fetch, no network.

import { exploreView, indicatorView, notFoundView, overviewView, provincesView, sourcesView } from "./views.js";
import { indicatorById } from "./data.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("[data-route]")];

// State the explorer and province sort keep between renders.
const exploreState = { query: "", category: "", sort: "name" };
let provinceSort = "population";
let compareFor = {};

function setActiveNav(route) {
  for (const link of navLinks) {
    const active = link.getAttribute("data-route") === route;
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function parseHash() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const parts = raw.split("/").filter((part) => part !== "");
  return { parts, raw };
}

function render() {
  const { parts, raw } = parseHash();
  let html;
  let title = "AngkaNusa — Indonesia in Numbers";
  let nav = "/";

  if (parts.length === 0) {
    html = overviewView();
  } else if (parts[0] === "explore") {
    html = exploreView(exploreState);
    title = "Explore indicators — AngkaNusa";
    nav = "/explore";
  } else if (parts[0] === "indicator" && parts[1]) {
    const entry = indicatorById(parts[1]);
    html = indicatorView(parts[1], compareFor[parts[1]] || "");
    title = entry ? `${entry.name} — AngkaNusa` : "Not found — AngkaNusa";
    nav = "/explore";
  } else if (parts[0] === "provinces") {
    html = provincesView(provinceSort);
    title = "Provinces by population — AngkaNusa";
    nav = "/provinces";
  } else if (parts[0] === "sources") {
    html = sourcesView();
    title = "Sources & methods — AngkaNusa";
    nav = "/sources";
  } else {
    html = notFoundView(raw);
    title = "Not found — AngkaNusa";
  }

  app.innerHTML = html;
  document.title = title;
  setActiveNav(nav);
  wireControls();
  window.__shotReady = true;
  window.scrollTo(0, 0);
}

function wireControls() {
  const queryInput = document.getElementById("q");
  if (queryInput) {
    queryInput.addEventListener("input", () => {
      exploreState.query = queryInput.value;
      renderExploreOnly();
    });
    queryInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") event.preventDefault();
    });
  }
  const categorySelect = document.getElementById("category");
  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      exploreState.category = categorySelect.value;
      renderExploreOnly();
    });
  }
  const sortSelect = document.getElementById("sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      exploreState.sort = sortSelect.value;
      renderExploreOnly();
    });
  }
  const compareSelect = document.getElementById("compare");
  if (compareSelect) {
    compareSelect.addEventListener("change", () => {
      const { parts } = parseHash();
      compareFor[parts[1]] = compareSelect.value;
      render();
      const again = document.getElementById("compare");
      if (again) again.focus();
    });
  }
  const provinceSelect = document.getElementById("sort-provinces");
  if (provinceSelect) {
    provinceSelect.addEventListener("change", () => {
      provinceSort = provinceSelect.value;
      render();
      const again = document.getElementById("sort-provinces");
      if (again) again.focus();
    });
  }
}

// Re-draws only the explorer's results, keeping the search box focused
// and the caret where the visitor left it.
function renderExploreOnly() {
  const queryInput = document.getElementById("q");
  const caret = queryInput ? queryInput.selectionStart : 0;
  const html = exploreView(exploreState);
  app.innerHTML = html;
  wireControls();
  const again = document.getElementById("q");
  if (again) {
    again.focus();
    again.setSelectionRange(caret, caret);
  }
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
