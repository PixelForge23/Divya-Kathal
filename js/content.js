/**
 * content.js – Data loading and story rendering for Divya Kathalu
 */

const Content = {
  cache: {},

  async loadJSON(path) {
    if (this.cache[path]) return this.cache[path];
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      this.cache[path] = data;
      return data;
    } catch (err) {
      console.error("Failed to load:", path, err);
      throw err;
    }
  },

  async getEpicIndex(epic) {
    return this.loadJSON(`data/${epic}/index.json`);
  },

  async getSection(epic, id) {
    return this.loadJSON(`data/${epic}/${id}.json`);
  },

  /**
   * Build a flat search index from all loaded data
   */
  async buildSearchIndex() {
    const index = [];

    // Ramayana
    try {
      const ram = await this.getEpicIndex("ramayana");
      for (const k of ram.kandas) {
        index.push({
          epic: "ramayana",
          epicName: "రామాయణం",
          epicNameEn: "Ramayana",
          id: k.id,
          title: k.name,
          titleEn: k.nameEn,
          type: "kanda",
          snippet: k.summary || "",
          searchText: `${k.name} ${k.nameEn} ${k.summary || ""}`.toLowerCase()
        });
        try {
          const full = await this.getSection("ramayana", k.id);
          if (full.stories) {
            full.stories.forEach((s, i) => {
              index.push({
                epic: "ramayana",
                epicName: "రామాయణం",
                epicNameEn: "Ramayana",
                id: k.id,
                storyIndex: i,
                title: s.title,
                titleEn: s.titleEn || s.title,
                type: "story",
                snippet: (s.paragraphs && s.paragraphs[0]) || s.summary || "",
                searchText: `${s.title} ${s.titleEn || ""} ${(s.paragraphs || []).join(" ")} ${(s.characters || []).join(" ")} ${(s.events || []).join(" ")}`.toLowerCase()
              });
            });
          }
          if (full.introduction) {
            index[index.length - 1].searchText += " " + full.introduction.toLowerCase();
          }
        } catch (_) {}
      }
    } catch (_) {}

    // Mahabharata
    try {
      const maha = await this.getEpicIndex("mahabharata");
      for (const p of maha.parvas) {
        index.push({
          epic: "mahabharata",
          epicName: "మహాభారతం",
          epicNameEn: "Mahabharata",
          id: p.id,
          title: p.name,
          titleEn: p.nameEn,
          type: "parva",
          snippet: p.summary || "",
          searchText: `${p.name} ${p.nameEn} ${p.summary || ""}`.toLowerCase()
        });
        try {
          const full = await this.getSection("mahabharata", p.id);
          if (full.stories) {
            full.stories.forEach((s, i) => {
              index.push({
                epic: "mahabharata",
                epicName: "మహాభారతం",
                epicNameEn: "Mahabharata",
                id: p.id,
                storyIndex: i,
                title: s.title,
                titleEn: s.titleEn || s.title,
                type: "story",
                snippet: (s.paragraphs && s.paragraphs[0]) || s.summary || "",
                searchText: `${s.title} ${s.titleEn || ""} ${(s.paragraphs || []).join(" ")} ${(s.characters || []).join(" ")} ${(s.events || []).join(" ")}`.toLowerCase()
              });
            });
          }
        } catch (_) {}
      }
    } catch (_) {}

    // Bhagavad Gita
    try {
      const gita = await this.getEpicIndex("bhagavad-gita");
      for (const ch of gita.chapters) {
        index.push({
          epic: "bhagavad-gita",
          epicName: "భగవద్గీత",
          epicNameEn: "Bhagavad Gita",
          id: ch.id,
          title: ch.name,
          titleEn: ch.nameEn,
          type: "chapter",
          snippet: ch.summary || "",
          searchText: `${ch.name} ${ch.nameEn} ${ch.summary || ""}`.toLowerCase()
        });
        try {
          const full = await this.getSection("bhagavad-gita", ch.id);
          if (full.verses) {
            full.verses.forEach((v) => {
              index.push({
                epic: "bhagavad-gita",
                epicName: "భగవద్గీత",
                epicNameEn: "Bhagavad Gita",
                id: ch.id,
                verseNum: v.number,
                title: `${ch.name} – శ్లోకం ${v.number}`,
                titleEn: `${ch.nameEn} – Verse ${v.number}`,
                type: "verse",
                snippet: v.meaning || v.explanation || "",
                searchText: `${v.sanskrit || ""} ${v.telugu || ""} ${v.meaning || ""} ${v.explanation || ""}`.toLowerCase()
              });
            });
          }
          if (full.introduction) {
            index.push({
              epic: "bhagavad-gita",
              epicName: "భగవద్గీత",
              epicNameEn: "Bhagavad Gita",
              id: ch.id,
              title: ch.name + " – పరిచయం",
              titleEn: ch.nameEn + " – Introduction",
              type: "intro",
              snippet: full.introduction.slice(0, 120),
              searchText: full.introduction.toLowerCase()
            });
          }
        } catch (_) {}
      }
    } catch (_) {}

    return index;
  }
};
