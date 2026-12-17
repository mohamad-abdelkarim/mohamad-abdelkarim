# Mohamad Abdelkarim — Portfolio website

Live site: **https://mohamad-abdelkarim.github.io/**

Built with [Astro](https://astro.build) and published automatically by GitHub Pages.
Everything you see on the site comes from text files and pictures in this repo — you never need to touch the code to change content.

---

## Contents

1. [How updating works](#1-how-updating-works)
2. [Where everything is](#2-where-everything-is)
3. [Change your name, contact details or home page text](#3-change-your-name-contact-details-or-home-page-text)
4. [Edit the About page](#4-edit-the-about-page)
5. [Add a new project](#5-add-a-new-project)
6. [Edit, reorder, hide or delete a project](#6-edit-reorder-hide-or-delete-a-project)
7. [Choose the projects in the home page slider](#7-choose-the-projects-in-the-home-page-slider)
8. [Add a 3D model, video or render-vs-built slider](#8-add-a-3d-model-video-or-render-vs-built-slider)
9. [Replace the CV or portfolio PDF](#9-replace-the-cv-or-portfolio-pdf)
10. [Change colours, fonts or the logo](#10-change-colours-fonts-or-the-logo)
11. [Preview the site on your computer](#11-preview-the-site-on-your-computer-optional)
12. [If something goes wrong](#12-if-something-goes-wrong)
13. [Custom domain](#13-custom-domain)

---

## 1. How updating works

1. Change a file (on github.com, or on your computer).
2. Commit and push (on github.com, "Commit changes" does both).
3. GitHub rebuilds the site automatically. After about 2 minutes the change is live.
   You can watch progress in the **Actions** tab: a green tick means it worked, a red cross means something needs fixing (see [section 12](#12-if-something-goes-wrong)).

**Editing on github.com (no software needed):** open a file → click the pencil icon → edit → **Commit changes**.
To add pictures: open the folder → **Add file → Upload files** → drag the pictures in → **Commit changes**.

**Editing on your computer:** edit the files in this folder with any text editor (VS Code is a good free one), then commit and push with GitHub Desktop or:

```bash
git add .
git commit -m "Describe your change"
git push
```

---

## 2. Where everything is

| What | File or folder |
| --- | --- |
| Name, role, location, email, phone, social links, home page summary | `src/data/site.json` |
| About page (bio, numbers, experience, skills, software, education) | `src/data/about.json` |
| Projects (one folder each) | `src/content/projects/<project-name>/` |
| A project's text and layout | `src/content/projects/<project-name>/index.md` |
| A project's pictures | `src/content/projects/<project-name>/images/` |
| 3D models (.glb) and video files (.mp4) | `public/media/<project-name>/` |
| CV and portfolio PDF downloads | `public/Mohamad_Abdelkarim_CV.pdf`, `public/Mohamad_Abdelkarim_Portfolio_2026.pdf` |
| Colours and fonts | `src/styles/global.css` |
| Logo | `src/components/Logo.astro` and `public/favicon.svg` (browser tab icon) |
| Web address settings | `astro.config.mjs` |

---

## 3. Change your name, contact details or home page text

Open `src/data/site.json`. Change the text between the quotes:

```json
"name": "Mohamad Abdelkarim",
"role": "Architect & 3D Design Lead",
"location": "Riyadh, Saudi Arabia",
"email": "Mohamadabdelkarim98@gmail.com",
"phone": "+966 53 051 1946",
```

- `summary` → the three short texts under the home page slider (`\n` starts a new line).
- `description` → the text Google and link previews show.
- `social` → add your links between the quotes, e.g. `"url": "https://www.linkedin.com/in/your-name"`. Links left empty are not shown.

Keep the quotes and commas exactly as they are — a missing comma stops the site from building.

---

## 4. Edit the About page

Open `src/data/about.json`. Each part of the page is one entry:

- `intro` — the bio paragraphs (each paragraph in its own quotes, separated by commas).
- `stats` — the three numbers (5+, 100+, Lead).
- `whatIDo` — the bullet list.
- `vision` — the title, text and approach.
- `experience` — one `{ ... }` per job. To add a job, copy one whole `{ ... },` block and paste it at the top of the list, then change it.
- `skills`, `software`, `certificates`, `education`, `languages` — lists you can add to or shorten.

---

## 5. Add a new project

### Step 1 — Create the folder

Copy an existing project folder in `src/content/projects/` (for example `the-wood-expo`) and rename the copy, e.g. `riyadh-season-booth`.

- The folder name becomes the page address: `mohamad-abdelkarim.github.io/projects/riyadh-season-booth/`
- Use lowercase letters, numbers and dashes only — no spaces.

On github.com you can't copy a folder, so instead: open `src/content/projects/`, click **Add file → Create new file**, type `riyadh-season-booth/index.md` as the name, paste the template from step 3, commit, then upload pictures into `riyadh-season-booth/images/`.

### Step 2 — Add the pictures

Delete the old pictures from the copied `images/` folder and put in your new ones.

- JPG or PNG. About 2000–2500 px wide is plenty; the site automatically makes smaller, faster versions.
- Name them simply, e.g. `01-front.jpg`, `02-lounge.jpg` (no spaces).

### Step 3 — Write `index.md`

The file has a header between two `---` lines. This template shows every option:

```yaml
---
title: Riyadh Season Booth
category: exhibitions          # interior | exhibitions | architecture | art
summary: Exhibition booth · Client name   # short line in the home page list
order: 5                       # position in the home page list (1 = first)
featured: 2                    # optional — show in the home page slider, in this position
hidden: false                  # optional — true hides the project without deleting it
cover: ./images/01-front.jpg   # main picture: top of the project page + home page hover preview
coverCaption: Front view       # optional
intro: One or two sentences that open the project page.
meta:                          # the small facts table next to the title
  - label: Client
    value: Client name
  - label: Type
    value: Exhibition booth
  - label: Year
    value: '2026'
blocks:                        # the rest of the page, from top to bottom
  - type: text
    heading: The idea          # optional
    body: |
      First paragraph.

      Second paragraph (leave an empty line between paragraphs).
    list:                      # optional
      title: Key elements
      items:
        - First point
        - Second point
  - type: images
    layout: 3                  # full, 2, 3 or 4 pictures per row
    images:
      - src: ./images/02-lounge.jpg
        caption: Lounge        # optional
      - src: ./images/03-detail.jpg
      - src: ./images/04-top-view.jpg
  - type: text
    heading: Details
    body: Another section of text.
  - type: images
    layout: full
    images:
      - src: ./images/05-night.jpg
---
```

Blocks can go in any order and you can use each type as many times as you like — that's how text and pictures can sit in different places on each project.

**Writing rules (YAML):**
- Indentation matters: use spaces (never tabs), and keep the same indentation as the template.
- If a text starts with a number or contains a colon `:`, put it in quotes: `value: '2026'`, `summary: 'Client: Ministry'`.
- Picture paths start with `./images/` and must match the file name exactly (including `.jpg` / `.png`, upper and lower case).

### Step 4 — Commit and push

The project appears in the home page list, in its category filter, and gets its own page.

---

## 6. Edit, reorder, hide or delete a project

- **Edit text or pictures** — change the project's `index.md` or its `images/` folder.
- **Reorder** — change the `order:` numbers. Lower numbers come first. Numbers don't need to be consecutive (you can use 5, 10, 15… to leave room).
- **Hide** — add `hidden: true` to its `index.md`. It disappears from the site but stays in the repo.
- **Delete** — delete the whole project folder.
- **Change its category** — change `category:` to `interior`, `exhibitions`, `architecture` or `art`.
- **Rename the category labels** — edit `CATEGORIES` in `src/lib/site.ts`.

---

## 7. Choose the projects in the home page slider

Add `featured:` with a number to any project — `featured: 1` is the first slide, `featured: 2` the second, and so on.
Remove the `featured:` line to take a project out of the slider. The slider uses each project's `cover` picture; wide pictures work best.

---

## 8. Add a 3D model, video or render-vs-built slider

Add any of these blocks to any project's `blocks:` list, wherever you want them on the page.

### 3D model

1. Export a `.glb` file (3ds Max, Blender and Rhino can all export glTF/GLB). Keep it under ~20 MB — compress textures if needed.
2. Put it in `public/media/<project-name>/`, e.g. `public/media/majlis/model.glb`.
3. Add:

```yaml
  - type: model
    src: media/majlis/model.glb
    heading: 3D model                       # optional
    poster: ./images/01-feature-wall.jpg    # optional picture shown while it loads
    caption: Drag to explore the room       # optional
```

Visitors can rotate it with the mouse or a finger, and zoom.

### Video

Either a YouTube or Vimeo link (best for long or large videos — they load faster), or an `.mp4` file in `public/media/<project-name>/`.
Keep `.mp4` files under ~50 MB; GitHub refuses any file over 100 MB.

```yaml
  - type: video
    heading: Walkthrough film                    # optional
    src: https://www.youtube.com/watch?v=XXXXXXXXXXX
    # or: src: media/majlis/walkthrough.mp4
    poster: ./images/01-feature-wall.jpg         # optional, for .mp4 files
    caption: 3D animation                        # optional
```

### Render vs built

Two pictures of the same view, with a slider visitors drag across. Put both pictures in the project's `images/` folder.
They look best taken from the same angle and with the same proportions.

```yaml
  - type: compare
    before: ./images/render.jpg
    after: ./images/on-site.jpg
    beforeLabel: Render          # optional
    afterLabel: Built            # optional
    heading: Render vs built     # optional
```

---

## 9. Replace the CV or portfolio PDF

Upload the new file into `public/` with **exactly the same name** (`Mohamad_Abdelkarim_CV.pdf` or `Mohamad_Abdelkarim_Portfolio_2026.pdf`) to replace it.
If you use a different name, update `cv` or `portfolio` in `src/data/site.json` to match.

---

## 10. Change colours, fonts or the logo

- **Colours** — at the top of `src/styles/global.css`:
  `--ink` (text and dark backgrounds), `--paper` (background), `--accent` (the orange), `--accent-text` (orange used for text).
- **Fonts** — the site uses Archivo (headings) and Inter Tight (text) from Google Fonts. To change them, update the font link in `src/layouts/Base.astro` and the `--display` / `--text` lines in `global.css`.
- **Logo** — `src/components/Logo.astro` draws the zigzag MA. The browser tab icon is `public/favicon.svg`.

---

## 11. Preview the site on your computer (optional)

Install [Node.js](https://nodejs.org) version 22.23 or newer, then open a terminal in this folder:

```bash
npm install        # only the first time
npm run dev        # live preview at http://localhost:4321/
```

The preview updates as you save files, and shows a clear error message (with the file and line) if something is wrong.
Press `Ctrl + C` in the terminal to stop it.

---

## 12. If something goes wrong

- **The site didn't change** — open the **Actions** tab. If the latest run is still yellow, wait. If it's red, click it and open the **build** step: the error names the file and the problem.
- **"ImageNotFound" / picture not found** — a picture path in `index.md` doesn't match a file in `images/`. Check spelling, `.jpg` vs `.png`, and capital letters.
- **An error pointing to a line of an `index.md` file** (YAML error) — usually indentation, a tab character, a missing `:` after a field name, or a text containing `:` that needs quotes.
- **JSON error in `site.json` or `about.json`** — usually a missing or extra comma, or a missing quote.
- **To undo a change** — on github.com open the file → **History** → pick the previous version, or revert the commit.

---

## 13. Custom domain

To use your own domain (e.g. `mohamadabdelkarim.com`):

1. Buy the domain and, at your domain provider, point it to GitHub Pages ([GitHub's instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
2. In this repo: **Settings → Pages → Custom domain**, enter the domain and tick **Enforce HTTPS**.
3. In `astro.config.mjs`, change `site:` to `'https://mohamadabdelkarim.com'` (keep `base: '/'`), then commit and push.
