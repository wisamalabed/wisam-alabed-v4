# Wisam Al Abed — Terminal Resume

![License](https://img.shields.io/badge/license-GPLv3-blue.svg?style=flat-square)
![HTML](https://img.shields.io/badge/html-5-orange?style=flat-square)
![CSS](https://img.shields.io/badge/css-3-blue?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/deployed-GitHub%20Pages-black?style=flat-square)
![Status](https://img.shields.io/badge/status-active-success?style=flat-square)

A retro-inspired, terminal-style personal resume website built with **pure HTML + CSS**.

Designed to feel like a real shell session — minimal, fast, and expressive.

[See it Here](https://wisamalabed.github.io/wisam-alabed-v4/)

---

## 🧠 Terminal Concept

This project treats your resume as a command-line interface:

```bash
$ whoami
Wisam Al Abed

$ experience --list
University of Toronto DSI
Kotn
IBM MEA
XYpper Technologies
McGill University
```

---

## 📄 Updating the PDF resume

The PDF at `site/resume.pdf` is generated from the
[JSON Resume](https://jsonresume.org) file in
[this gist](https://gist.github.com/wisamalabed/6c826f000b9d865a34c0ba6a4841cdb1),
using the [resumed](https://github.com/rbardini/resumed) CLI and the
[stackoverflow](https://github.com/phoinixi/jsonresume-theme-stackoverflow) theme.
`pdf-theme.mjs` wraps the theme so a job or project is never split across
pages.

Requires Node.js. Run it outside the repository, so `node_modules/` and
`resume.json` don't end up in git:

```bash
mkdir -p ~/resume-build && cd ~/resume-build
curl -fsSL -o resume.json https://gist.githubusercontent.com/wisamalabed/6c826f000b9d865a34c0ba6a4841cdb1/raw/
cp /path/to/wisam-alabed-v4/pdf-theme.mjs .
npm install resumed puppeteer jsonresume-theme-stackoverflow
TZ=UTC npx resumed export resume.json --theme "$PWD/pdf-theme.mjs" --output resume.pdf
```

- `pdf-theme.mjs` is copied next to `node_modules/` so it can find the theme,
  and passed by full path because `resumed` doesn't resolve relative paths.
- Keeping jobs whole can push content onto a third page. Check the page count
  (for example with `pdfinfo resume.pdf`) and shorten text if it's over two.
- `TZ=UTC` stops dates such as `2015-01` showing as the previous month.
- The gist's `/raw/` URL can serve an old copy for a few minutes after you
  save. If the PDF looks out of date, wait and download again.
- The theme reads `basics.website`, not `basics.url`, for the site link, so
  the gist sets both.

Copy `resume.pdf` to `site/resume.pdf`, commit it, and run the
**Deploy Terminal Resume** workflow from the Actions tab to publish it.
