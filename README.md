# Solomon Rajan — Portfolio & Blog

[![GitHub Pages](https://img.shields.io/github/deployments/solomonrajan/solomonrajan.github.io/github-pages?label=Deployment&style=flat-square&logo=github)](https://solomonrajan.github.io)
[![Last Commit](https://img.shields.io/github/last-commit/solomonrajan/solomonrajan.github.io?label=Last%20Commit&style=flat-square&logo=git)](https://github.com/solomonrajan/solomonrajan.github.io/commits)
[![License: MIT](https://img.shields.io/badge/Code%20License-MIT-1a73e8?style=flat-square)](LICENSE)

Personal website and professional portfolio of **Solomon Rajan**, Officer – Labour Relations based in Kottayam, Kerala, India. Built with native HTML, CSS, and Vanilla JavaScript around Material Design 3, Bento layouts, and frosted-glass surfaces, focused on industrial relations, statutory compliance, payroll administration, employee wellbeing, and HR tooling.

**Live Site:** [solomonrajan.github.io](https://solomonrajan.github.io)

---

## Site Overview

| Page | Purpose |
| :--- | :--- |
| [index.html](index.html) | Bento landing hub with quick links, live IST clock, and local weather |
| [about.html](about.html) | Background, Career Evolution Arc, core competencies, and accreditations |
| [resume.html](resume.html) | Curriculum Vitae and experience timeline |
| [portfolio.html](portfolio.html) | HR workflows, HRMS projects, and software work |
| [blog.html](blog.html) | Articles on Labour Relations, Social Work, and Employee Wellbeing |
| [contact.html](contact.html) | Direct contact links and inquiry form |
| [changelog.html](changelog.html) | Searchable release timeline rendered from [assets/changelog.html](assets/changelog.html) |

---

## Design & Tech Stack

- **Core Stack:** Zero-framework HTML5, CSS3, and ES6+ JavaScript, hosted on **GitHub Pages** with privacy-first **GoatCounter** analytics (`assets/js/count.js`).
- **Design System:** Material Design 3 Expressive tokens (`assets/css/material-tokens.css`, `assets/css/m3-expressive.css`, `assets/css/style.css`), light/dark/system dynamic theming (`#1a73e8` / `#8ab4f8` primary, `#ffffff` / `#202124` surfaces), frosted-glass cards, and subtle ambient background planes.
- **Navigation & Motion:** Centered floating dock navbar (`assets/css/style.css`) with a GPU-composited liquid sliding pill highlighter (`assets/js/main.js`), progressive blurred scroll fade under the dock, floating mobile drawer, and kinetic variable-font typography.
- **Typography:** **Bricolage Grotesque** (display), **Plus Jakarta Sans** (body), **JetBrains Mono** (monospace), and **Material Symbols Outlined**.

---

## Repository Structure

```text
.
├── index.html              # Bento homepage
├── about.html              # About & Career Evolution Arc
├── resume.html             # Resume / CV
├── portfolio.html          # Portfolio showcase
├── blog.html               # Blog index
├── contact.html            # Contact page
├── changelog.html          # Searchable release timeline page
├── CHANGELOG.md            # Generated Conventional Commits log
├── package.json            # Blog build script (`npm run build:blog`)
├── .github/workflows/
│   ├── build-blog.yml      # Auto-builds MDX posts into HTML on push
│   └── changelog.yml       # Auto-updates CHANGELOG.md on push
└── assets/
    ├── blog/
    │   ├── content/        # Source .md / .mdx articles
    │   ├── template.html   # Article HTML shell
    │   └── *.html          # Compiled blog post pages
    ├── css/                # style.css, m3-expressive.css, material-tokens.css
    ├── js/                 # main.js, theme.js, count.js
    ├── scripts/
    │   └── build-blog.js   # Markdown-to-HTML compiler (marked + gray-matter)
    ├── docs/               # Downloadable documents (e.g., resume PDF)
    ├── images/             # Site imagery and icons
    ├── logos/              # Brand and platform SVG logos
    └── changelog.html      # Version timeline entries loaded by changelog.html
```

---

## Local Development

The site runs as static files with no frontend bundler required.

1. Clone the repository:
   ```bash
   git clone https://github.com/solomonrajan/solomonrajan.github.io.git
   cd solomonrajan.github.io
   ```
2. Start a local static server (recommended so `fetch` calls such as `assets/changelog.html` and article previews work without file-origin restrictions):
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

### Building Blog Posts

Blog articles live as `.mdx` / `.md` files with YAML frontmatter in `assets/blog/content/`.

```bash
npm install
npm run build:blog
```

Pushing updates to `assets/blog/content/`, `assets/blog/template.html`, or `assets/scripts/build-blog.js` on `main`/`master` also triggers `.github/workflows/build-blog.yml` to compile static HTML into `assets/blog/`.

---

## Licensing

This repository uses a dual license:

- **Source Code (`HTML`, `CSS`, `JS`, build scripts):** Licensed under the [MIT License](LICENSE).
- **Written Content, Resume & Personal Media:** [All Rights Reserved](COPYRIGHT.md). Personal biography, articles, resume documents, photographs, and custom media may not be redistributed without permission.
