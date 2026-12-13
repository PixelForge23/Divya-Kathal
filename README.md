# Divya Kathalu – దివ్య కథలు

A complete, professional, mobile-friendly website for reading Hindu epics in Telugu:

- **Ramayana** (రామాయణం) – 7 Kandas  
- **Mahabharata** (మహాభారతం) – 18 Parvas  
- **Bhagavad Gita** (భగవద్గీత) – 18 Chapters  

Built with pure **HTML5**, **CSS3**, **Vanilla JavaScript**, and **JSON** data files. No frameworks, no images, no databases, no paid APIs.

---

## Folder Structure

```
Divya-Kathalu/
├── index.html              # Main page & app shell
├── README.md               # This file
├── css/
│   └── style.css           # All styling (light/dark, responsive)
├── js/
│   ├── app.js              # Navigation, views, story reader
│   ├── search.js           # Global search across all JSON
│   └── content.js          # JSON loading & search index builder
└── data/
    ├── ramayana/
    │   ├── index.json      # List of 7 Kandas
    │   ├── bala-kanda.json
    │   ├── ayodhya-kanda.json
    │   ├── aranya-kanda.json
    │   ├── kishkindha-kanda.json
    │   ├── sundara-kanda.json
    │   ├── yuddha-kanda.json
    │   └── uttara-kanda.json
    ├── mahabharata/
    │   ├── index.json      # List of 18 Parvas
    │   └── [18 parva].json
    └── bhagavad-gita/
        ├── index.json      # List of 18 chapters
        └── chapter-01.json … chapter-18.json
```

---

## Purpose of Each File

| File | Role |
|------|------|
| `index.html` | Structure only: header, search, home cards, view containers, footer |
| `css/style.css` | Complete design system – cream/saffron theme, dark mode, reader layout, mobile |
| `js/app.js` | Routing between home / epic list / reader, prev-next navigation, theme |
| `js/search.js` | Builds results from the live search index, displays matches |
| `js/content.js` | `fetch()` of JSON, caching, building the global search index |
| `data/**/*.json` | **All** story text, characters, events, morals, verses |

---

## Where to Add Content

### Ramayana
- Edit or expand files in `data/ramayana/`.
- Each Kanda JSON has `introduction` + `stories[]` (title, paragraphs, characters, events, morals).
- Add new stories inside the `stories` array of the relevant Kanda file.

### Mahabharata
- Files in `data/mahabharata/`.
- Same pattern: `introduction` + `stories[]`.
- One file per Parva (already created for all 18).

### Bhagavad Gita
- Files in `data/bhagavad-gita/chapter-XX.json`.
- Structure:
  - `introduction`, `teachings[]`
  - `verses[]` – each with `number`, `sanskrit`, `telugu`, `meaning`, `explanation`
- **Important:** Full traditional 700 verses are not all present. Sample authentic verses are included in early chapters. Expand the `verses` array from verified sources. The `note` field clearly marks incomplete content.

---

## How to Run Locally

1. Clone or download this folder.
2. Serve with any static server (required for `fetch()` of JSON):

```bash
# Python
cd Divya-Kathalu
python -m http.server 8000

# or Node
npx serve .
```

3. Open `http://localhost:8000` in a browser.

Opening `index.html` directly via `file://` may block JSON loading in some browsers.

---

## Publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload the entire `Divya-Kathalu` contents (or push the folder).
3. Go to **Settings → Pages**.
4. Source: Deploy from branch `main` (or `master`), folder `/ (root)`.
5. After a minute, the site will be live at `https://<username>.github.io/<repo>/`.

Relative paths are used throughout, so it works on GitHub Pages without changes.

---

## Features

- Global search across all three epics (Telugu + English)
- Previous / Next navigation inside sections
- Light & Dark reading modes (persisted)
- Fully responsive
- No images – typography and clean cards only
- UTF-8 Telugu support
- Clear error messages when a JSON file is missing

---

## Content Notes

- Ramayana and Mahabharata contain sequential story summaries in Telugu with characters, key events, and moral lessons.
- Bhagavad Gita chapters have accurate names, introductions, and key teachings. Sample verses are authentic; the full set of 700 should be completed from standard editions (e.g., with Telugu meaning) by expanding the JSON files.
- No content is presented as “complete” when it is still being filled.

---

**Divya Kathalu** – Read the eternal stories with clarity and devotion.
