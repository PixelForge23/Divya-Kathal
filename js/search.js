/**
 * search.js – Global search across all epic JSON data
 */

const Search = {
  index: [],
  ready: false,

  async init() {
    try {
      this.index = await Content.buildSearchIndex();
      this.ready = true;
    } catch (err) {
      console.error("Search index build failed:", err);
      this.index = [];
    }
  },

  query(term) {
    if (!term || term.trim().length < 2) return [];
    const q = term.trim().toLowerCase();
    const results = [];

    for (const item of this.index) {
      if (item.searchText && item.searchText.includes(q)) {
        results.push(item);
        if (results.length >= 40) break;
      }
    }

    // Prefer exact title matches
    results.sort((a, b) => {
      const aTitle = (a.title + " " + a.titleEn).toLowerCase();
      const bTitle = (b.title + " " + b.titleEn).toLowerCase();
      const aExact = aTitle.includes(q) ? 0 : 1;
      const bExact = bTitle.includes(q) ? 0 : 1;
      return aExact - bExact;
    });

    return results;
  },

  renderResults(results, container) {
    if (!results.length) {
      container.innerHTML = `<div class="search-empty">ఫలితాలు కనుగొనబడలేదు / No results found</div>`;
      container.classList.add("active");
      return;
    }

    container.innerHTML = results
      .map(
        (r, i) => `
      <div class="search-item" data-index="${i}" tabindex="0" role="option">
        <div class="epic">${r.epicNameEn} · ${r.epicName}</div>
        <div class="title">${r.title}</div>
        <div class="snippet">${(r.snippet || "").slice(0, 140)}${(r.snippet || "").length > 140 ? "…" : ""}</div>
      </div>`
      )
      .join("");

    container.classList.add("active");

    container.querySelectorAll(".search-item").forEach((el) => {
      el.addEventListener("click", () => {
        const item = results[parseInt(el.dataset.index, 10)];
        if (item) App.openFromSearch(item);
        container.classList.remove("active");
        document.getElementById("globalSearch").value = "";
      });
    });
  }
};
