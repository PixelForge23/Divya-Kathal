/**
 * app.js – Main application logic for Divya Kathalu
 */

const App = {
  currentEpic: null,
  currentSection: null,
  currentStoryIndex: 0,
  sectionData: null,

  init() {
    this.bindEvents();
    this.applyTheme();
    Search.init();
  },

  bindEvents() {
    // Theme toggle
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("dk-theme", next);
      this.updateThemeIcon();
    });

    // Epic cards
    document.querySelectorAll(".epic-card").forEach((card) => {
      card.addEventListener("click", () => {
        const epic = card.dataset.epic;
        if (epic) this.showEpic(epic);
      });
    });

    // Search
    const input = document.getElementById("globalSearch");
    const resultsBox = document.getElementById("searchResults");

    input?.addEventListener("input", () => {
      const q = input.value;
      if (q.trim().length < 2) {
        resultsBox.classList.remove("active");
        resultsBox.innerHTML = "";
        return;
      }
      if (!Search.ready) {
        resultsBox.innerHTML = `<div class="search-empty">సెర్చ్ లోడ్ అవుతోంది…</div>`;
        resultsBox.classList.add("active");
        return;
      }
      const results = Search.query(q);
      Search.renderResults(results, resultsBox);
    });

    input?.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        resultsBox.classList.remove("active");
        input.blur();
      }
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) {
        resultsBox?.classList.remove("active");
      }
    });

    // Home link
    document.getElementById("logoLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      this.showHome();
    });
  },

  applyTheme() {
    const saved = localStorage.getItem("dk-theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
    this.updateThemeIcon();
  },

  updateThemeIcon() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀️" : "🌙";
    btn.title = isDark ? "Light mode" : "Dark mode";
  },

  showView(id) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const el = document.getElementById(id);
    if (el) el.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  showHome() {
    this.currentEpic = null;
    this.currentSection = null;
    this.showView("homeView");
  },

  async showEpic(epic) {
    this.currentEpic = epic;
    this.currentSection = null;
    this.showView("epicView");

    const container = document.getElementById("epicContent");
    container.innerHTML = `<div class="loading">లోడ్ అవుతోంది…</div>`;

    try {
      const index = await Content.getEpicIndex(epic);
      let html = "";

      if (epic === "ramayana") {
        html = this.renderRamayanaList(index);
      } else if (epic === "mahabharata") {
        html = this.renderMahabharataList(index);
      } else if (epic === "bhagavad-gita") {
        html = this.renderGitaList(index);
      }

      container.innerHTML = html;

      container.querySelectorAll(".item-card").forEach((card) => {
        card.addEventListener("click", () => {
          const id = card.dataset.id;
          if (id) this.showSection(epic, id);
        });
      });
    } catch (err) {
      container.innerHTML = `<div class="error-msg">డేటా లోడ్ చేయడంలో లోపం. దయచేసి ఫైళ్లను తనిఖీ చేయండి.<br>${err.message}</div>`;
    }
  },

  renderRamayanaList(index) {
    const items = (index.kandas || [])
      .map(
        (k) => `
      <div class="item-card" data-id="${k.id}">
        <div>
          <h3>${k.name}</h3>
          <div class="meta">${k.nameEn} · ${k.summary ? k.summary.slice(0, 80) + "…" : ""}</div>
        </div>
        <span class="arrow">→</span>
      </div>`
      )
      .join("");

    return `
      <div class="nav-bar">
        <button type="button" onclick="App.showHome()">← హోమ్</button>
        <span class="sep">/</span>
        <span>రామాయణం</span>
      </div>
      <h2 class="section-title">రామాయణం</h2>
      <p class="section-subtitle">Ramayana – ఏడు కాండలు</p>
      <div class="section-intro">${index.introduction || "వాల్మీకి మహర్షి రచించిన ఆదికావ్యం. ధర్మం, భక్తి, కర్తవ్యం యొక్క గొప్ప కథ."}</div>
      <div class="item-list">${items}</div>
    `;
  },

  renderMahabharataList(index) {
    const items = (index.parvas || [])
      .map(
        (p) => `
      <div class="item-card" data-id="${p.id}">
        <div>
          <h3>${p.name}</h3>
          <div class="meta">${p.nameEn}</div>
        </div>
        <span class="arrow">→</span>
      </div>`
      )
      .join("");

    return `
      <div class="nav-bar">
        <button type="button" onclick="App.showHome()">← హోమ్</button>
        <span class="sep">/</span>
        <span>మహాభారతం</span>
      </div>
      <h2 class="section-title">మహాభారతం</h2>
      <p class="section-subtitle">Mahabharata – 18 పర్వాలు</p>
      <div class="section-intro">${index.introduction || "వ్యాస మహర్షి రచించిన మహాకావ్యం. ధర్మం, యుద్ధం, జీవిత పాఠాలు."}</div>
      <div class="item-list">${items}</div>
    `;
  },

  renderGitaList(index) {
    const items = (index.chapters || [])
      .map(
        (c) => `
      <div class="item-card" data-id="${c.id}">
        <div>
          <h3>${c.number}. ${c.name}</h3>
          <div class="meta">${c.nameEn} · ${c.versesCount || ""} శ్లోకాలు</div>
        </div>
        <span class="arrow">→</span>
      </div>`
      )
      .join("");

    return `
      <div class="nav-bar">
        <button type="button" onclick="App.showHome()">← హోమ్</button>
        <span class="sep">/</span>
        <span>భగవద్గీత</span>
      </div>
      <h2 class="section-title">భగవద్గీత</h2>
      <p class="section-subtitle">Bhagavad Gita – 18 అధ్యాయాలు</p>
      <div class="section-intro">${index.introduction || "కృష్ణార్జున సంవాదం. జీవితం, కర్మ, భక్తి, జ్ఞానం గురించిన శాశ్వత బోధ."}</div>
      <div class="item-list">${items}</div>
    `;
  },

  async showSection(epic, id, storyIndex = 0) {
    this.currentEpic = epic;
    this.currentSection = id;
    this.currentStoryIndex = storyIndex;
    this.showView("readerView");

    const container = document.getElementById("readerContent");
    container.innerHTML = `<div class="loading">లోడ్ అవుతోంది…</div>`;

    try {
      const data = await Content.getSection(epic, id);
      this.sectionData = data;

      if (epic === "bhagavad-gita") {
        container.innerHTML = this.renderGitaChapter(data);
      } else {
        container.innerHTML = this.renderStorySection(data, epic, storyIndex);
      }

      this.bindStoryNav(data, epic);
    } catch (err) {
      container.innerHTML = `<div class="error-msg">ఈ విభాగం లోడ్ కాలేదు.<br>${err.message}</div>`;
    }
  },

  renderStorySection(data, epic, storyIndex) {
    const stories = data.stories || [];
    const story = stories[storyIndex] || stories[0] || {};
    const epicNames = {
      ramayana: { te: "రామాయణం", en: "Ramayana" },
      mahabharata: { te: "మహాభారతం", en: "Mahabharata" }
    };
    const en = epicNames[epic] || { te: "", en: "" };

    let body = "";
    if (story.paragraphs && story.paragraphs.length) {
      body = story.paragraphs.map((p) => `<p>${p}</p>`).join("");
    } else if (data.introduction) {
      body = `<p>${data.introduction}</p>`;
    }

    if (story.characters && story.characters.length) {
      body += `<div class="characters"><h4>పాత్రలు / Characters</h4><p>${story.characters.join(" · ")}</p></div>`;
    }
    if (story.events && story.events.length) {
      body += `<div class="events"><h4>ముఖ్య సంఘటనలు / Key Events</h4><p>${story.events.join(" · ")}</p></div>`;
    }
    if (story.morals && story.morals.length) {
      body += `<div class="morals"><h4>నీతి పాఠాలు / Moral Lessons</h4><p>${story.morals.join(" · ")}</p></div>`;
    }

    // List all stories in this section if multiple
    let storyList = "";
    if (stories.length > 1) {
      storyList = `<div class="item-list" style="margin-top:2rem">
        <h3 style="margin-bottom:0.75rem;color:var(--accent-dark)">ఈ విభాగంలోని కథలు</h3>
        ${stories
          .map(
            (s, i) => `
          <div class="item-card" data-story="${i}">
            <div><h3>${s.title}</h3></div>
            <span class="arrow">→</span>
          </div>`
          )
          .join("")}
      </div>`;
    }

    return `
      <div class="reader">
        <div class="nav-bar">
          <button type="button" onclick="App.showEpic('${epic}')">← ${en.te}</button>
          <span class="sep">/</span>
          <span>${data.name || ""}</span>
        </div>
        <div class="reader-header">
          <div class="epic-label">${en.en} · ${en.te}</div>
          <h1>${story.title || data.name}</h1>
          <div class="kanda-name">${data.nameEn || data.name || ""}</div>
        </div>
        ${data.introduction && storyIndex === 0 ? `<div class="section-intro">${data.introduction}</div>` : ""}
        <div class="story-content">${body}</div>
        ${storyList}
        <div class="story-nav">
          <button type="button" id="prevStory" ${storyIndex <= 0 ? "disabled" : ""}>← మునుపటి</button>
          <button type="button" id="nextStory" ${storyIndex >= stories.length - 1 ? "disabled" : ""}>తదుపరి →</button>
        </div>
      </div>
    `;
  },

  renderGitaChapter(data) {
    let versesHtml = "";
    if (data.verses && data.verses.length) {
      versesHtml = data.verses
        .map(
          (v) => `
        <div class="verse-block" id="verse-${v.number}">
          <div class="verse-num">శ్లోకం ${v.number} / Verse ${v.number}</div>
          ${v.sanskrit ? `<div class="sanskrit">${v.sanskrit}</div>` : ""}
          ${v.telugu ? `<div class="telugu-script">${v.telugu}</div>` : ""}
          ${v.meaning ? `<div class="meaning"><strong>అర్థం:</strong> ${v.meaning}</div>` : ""}
          ${v.explanation ? `<div class="explanation">${v.explanation}</div>` : ""}
        </div>`
        )
        .join("");
    } else {
      versesHtml = `<div class="content-note">ఈ అధ్యాయం యొక్క పూర్తి శ్లోకాలు ఇంకా జోడించబడలేదు. దిగువన పరిచయం మరియు ముఖ్య బోధలు ఉన్నాయి. Authentic full verses can be added to the corresponding JSON file.</div>`;
    }

    const teachings = (data.teachings || [])
      .map((t) => `<li>${t}</li>`)
      .join("");

    return `
      <div class="reader">
        <div class="nav-bar">
          <button type="button" onclick="App.showEpic('bhagavad-gita')">← భగవద్గీత</button>
          <span class="sep">/</span>
          <span>అధ్యాయం ${data.number}</span>
        </div>
        <div class="reader-header">
          <div class="epic-label">Bhagavad Gita · భగవద్గీత</div>
          <h1>${data.number}. ${data.name}</h1>
          <div class="kanda-name">${data.nameEn}</div>
        </div>
        ${data.introduction ? `<div class="section-intro">${data.introduction}</div>` : ""}
        ${teachings ? `<div class="morals"><h4>ముఖ్య బోధలు / Key Teachings</h4><ul style="padding-left:1.2rem;margin-top:0.4rem">${teachings}</ul></div>` : ""}
        ${data.note ? `<div class="content-note">${data.note}</div>` : ""}
        <div class="story-content">${versesHtml}</div>
        <div class="story-nav">
          <button type="button" id="prevChapter" ${data.number <= 1 ? "disabled" : ""}>← మునుపటి అధ్యాయం</button>
          <button type="button" id="nextChapter" ${data.number >= 18 ? "disabled" : ""}>తదుపరి అధ్యాయం →</button>
        </div>
      </div>
    `;
  },

  bindStoryNav(data, epic) {
    const stories = data.stories || [];

    document.getElementById("prevStory")?.addEventListener("click", () => {
      if (this.currentStoryIndex > 0) {
        this.showSection(epic, this.currentSection, this.currentStoryIndex - 1);
      }
    });

    document.getElementById("nextStory")?.addEventListener("click", () => {
      if (this.currentStoryIndex < stories.length - 1) {
        this.showSection(epic, this.currentSection, this.currentStoryIndex + 1);
      }
    });

    // Gita chapter nav
    document.getElementById("prevChapter")?.addEventListener("click", () => {
      const num = data.number - 1;
      if (num >= 1) {
        const id = `chapter-${String(num).padStart(2, "0")}`;
        this.showSection("bhagavad-gita", id);
      }
    });

    document.getElementById("nextChapter")?.addEventListener("click", () => {
      const num = data.number + 1;
      if (num <= 18) {
        const id = `chapter-${String(num).padStart(2, "0")}`;
        this.showSection("bhagavad-gita", id);
      }
    });

    // Story list clicks inside section
    document.querySelectorAll("[data-story]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = parseInt(el.dataset.story, 10);
        this.showSection(epic, this.currentSection, idx);
      });
    });
  },

  openFromSearch(item) {
    if (!item) return;
    if (item.type === "story" && item.storyIndex !== undefined) {
      this.showSection(item.epic, item.id, item.storyIndex);
    } else {
      this.showSection(item.epic, item.id, 0);
    }
  }
};

document.addEventListener("DOMContentLoaded", () => App.init());
