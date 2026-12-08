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

## ✏️ Editing content

The site is plain HTML and CSS in `site/`, with no build step. Open
`site/index.html` in a browser to preview it, and use print preview to check
the printed layout.

The [gist](https://gist.github.com/wisamalabed/6c826f000b9d865a34c0ba6a4841cdb1)
is the source of truth for the resume's wording. The site can show less than
the PDF, but never different wording, so make each wording change in both the
gist and `site/index.html`, then regenerate the PDF as below.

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

Copy `resume.pdf` to `site/resume.pdf`, commit it, and deploy as below.

---

## 🚀 Deploying

Push to `main`, then run the **Deploy Terminal Resume** workflow from the
Actions tab. It only runs when started by hand.

- The version comes from the subject lines of the commits since the last
  tag, and the biggest bump wins: `BREAKING CHANGE` in a subject bumps the
  major version, a subject starting with exactly `feat:` the minor, and
  anything else the patch. With no new commits, it redeploys under the same
  version.
- The workflow fills in the `version: loading...` and `last deploy: loading...`
  lines in `site/index.html`. Leave those placeholders as they are; the deploy
  fails if it can't find them.
- The release tag is created only after a successful deploy.
- If the deploy step fails with "No artifacts named github-pages", it's a
  temporary GitHub problem. Re-run the job.
