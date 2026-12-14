const searchDialog = document.getElementById("site-search");
const searchButton = document.getElementById("search-toggle");
const searchInput = document.getElementById("site-search-query");
const searchStatus = document.getElementById("site-search-status");
const searchResults = document.getElementById("site-search-results");

let searchOpener;

function updateSearchResults() {
  const query = searchInput.value.trim().toLowerCase();
  const terms = query.split(/\s+/);
  const results = siteSearchEntries.filter((entry) => {
    if (!query) return entry.section === "Navigation";
    const text = [entry.title, entry.description, entry.section].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  searchResults.replaceChildren();
  for (const entry of results) {
    const item = document.createElement("li");
    const control = document.createElement(entry.href ? "a" : "button");
    control.textContent = entry.title;
    if (entry.href) {
      control.href = entry.href;
    } else {
      control.type = "button";
      control.addEventListener("click", entry.handler);
    }
    control.addEventListener("click", () => {
      if (entry.href) searchOpener = null;
      searchDialog.close();
    });
    item.append(control);
    searchResults.append(item);
  }
  searchStatus.textContent = query ? (results.length === 1 ? "1 result" : `${results.length} results`) : "Browse main pages";
}

if (searchButton && typeof searchDialog?.showModal === "function" && typeof siteSearchEntries !== "undefined") {
  function openSearch() {
    if (searchDialog.open) return;
    searchOpener = document.activeElement;
    searchInput.value = "";
    updateSearchResults();
    searchDialog.showModal();
  }

  searchButton.hidden = false;
  searchButton.addEventListener("click", openSearch);
  searchInput.addEventListener("input", updateSearchResults);
  searchDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      searchDialog.close();
    }
  });
  searchDialog.addEventListener("close", () => searchOpener?.focus());

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
  });
}
