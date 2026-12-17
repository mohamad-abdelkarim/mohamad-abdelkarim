# Website guide

Everything on the site comes from text files. You never need to touch the code to change content.

## Where things are

| What | File |
| --- | --- |
| Name, role, location, email, phone, home page summary, social links | `src/data/site.json` |
| About page (bio, experience, skills, software…) | `src/data/about.json` |
| Projects | `src/content/projects/<project-name>/index.md` + `images/` |
| CV and portfolio PDF downloads | `public/Mohamad_Abdelkarim_CV.pdf`, `public/Mohamad_Abdelkarim_Portfolio_2026.pdf` |
| 3D models and video files | `public/media/<project-name>/` |

After you change a file, commit and push: the site rebuilds itself in about 2 minutes.

## Add a project

1. Copy any project folder in `src/content/projects/` and rename it, e.g. `riyadh-season-booth`.
   The folder name becomes the link: `/projects/riyadh-season-booth/`. Use lowercase letters, numbers and dashes.
2. Put the pictures in its `images/` folder (JPG or PNG, around 2000 px wide is plenty — the site makes smaller versions automatically).
3. Edit `index.md`:

```yaml
---
title: Riyadh Season Booth
category: exhibitions        # interior | exhibitions | architecture | art
summary: Exhibition booth · Client name      # the short line in the home page list
order: 5                     # position in the home page list (smaller = higher)
featured: 2                  # optional: show in the home page slider, in this order
hidden: false                # optional: true hides the project without deleting it
cover: ./images/01-front.jpg # main picture (also the hover preview on the home page)
coverCaption: Front view     # optional
intro: One or two sentences that open the project page.
meta:                        # the small facts table at the top
  - label: Client
    value: Client name
  - label: Type
    value: Exhibition booth
blocks:                      # the rest of the page, top to bottom, in any order
  - type: text
    heading: The idea                  # optional
    body: |
      First paragraph.

      Second paragraph (leave an empty line between paragraphs).
    list:                              # optional
      title: Key elements
      items:
        - First point
        - Second point
  - type: images
    layout: 3                          # full, 2, 3 or 4 pictures per row
    images:
      - src: ./images/02-detail.jpg
        caption: Detail                # optional
      - src: ./images/03-lounge.jpg
      - src: ./images/04-top-view.jpg
---
```

Change `order:` numbers on other projects if you want the new one to sit between them.

## Add a 3D model, video or render/built comparison to any project

Add one of these blocks anywhere in a project's `blocks:` list.

**3D model** — export a `.glb` file (3ds Max, Blender and Rhino can all export glTF/GLB; keep it under ~20 MB).
Put it in `public/media/<project-name>/`:

```yaml
  - type: model
    src: media/majlis/model.glb
    heading: 3D model                  # optional
    poster: ./images/01-feature-wall.jpg   # optional picture shown while it loads
    caption: Drag to explore the room  # optional
```

**Video** — either a YouTube / Vimeo link (best for long or large videos), or an `.mp4` in `public/media/<project-name>/`
(keep files under ~50 MB; GitHub refuses files over 100 MB):

```yaml
  - type: video
    heading: Walkthrough film
    src: https://www.youtube.com/watch?v=XXXXXXXXXXX
    # or: src: media/majlis/walkthrough.mp4
    poster: ./images/01-feature-wall.jpg   # optional, for .mp4 files
```

**Render vs built** — two pictures of the same view, with a slider between them:

```yaml
  - type: compare
    before: ./images/render.jpg
    after: ./images/on-site.jpg
    beforeLabel: Render                # optional
    afterLabel: Built                  # optional
```

## Work on the site on your computer (optional)

Install [Node.js](https://nodejs.org) 22.23 or newer, then in this folder:

```bash
npm install      # once
npm run dev      # opens a live preview at http://localhost:4321/mohamad-abdelkarim/
```

If a file has a mistake (for example a picture name that doesn't exist), the preview and the build show which file and line.

## Web address

The site is published by GitHub Pages at `https://mohamad-abdelkarim.github.io/mohamad-abdelkarim/`.
The `/mohamad-abdelkarim` part comes from the repository name and is set as `base` in `astro.config.mjs`.

- **Rename the repo** → change `base` in `astro.config.mjs` to the new name.
- **Use a custom domain** (e.g. `mohamadabdelkarim.com`) → in GitHub: Settings → Pages → Custom domain,
  then set `site: 'https://mohamadabdelkarim.com'` and `base: '/'` in `astro.config.mjs`.
