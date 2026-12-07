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

The PDF at `site/resume-macchiato.pdf` is generated from the
[JSON Resume](https://jsonresume.org) file in
[this gist](https://gist.github.com/wisamalabed/6c826f000b9d865a34c0ba6a4841cdb1),
using the [resumed](https://github.com/rbardini/resumed) CLI.

Requires Node.js. Run it outside the repository, so `node_modules/` and
`resume.json` don't end up in git:

```bash
mkdir -p ~/resume-build && cd ~/resume-build
curl -fsSL -o resume.json https://gist.githubusercontent.com/wisamalabed/6c826f000b9d865a34c0ba6a4841cdb1/raw/
npm install resumed puppeteer jsonresume-theme-macchiato
npx resumed export resume.json --theme jsonresume-theme-macchiato --output resume.pdf
```

Copy `resume.pdf` to `site/resume-macchiato.pdf`, commit it, and run the
**Deploy Terminal Resume** workflow from the Actions tab to publish it.
