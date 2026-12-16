# Kamila Dilmurat — Portfolio Website

A static, multi-page portfolio (no build tools needed) ready for GitHub Pages.

## Pages
- `index.html` — home: summary, stats, research focus, featured papers, contact
- `research.html` — research framework, themes, current manuscripts, toolkit
- `publications.html` — all publications (topic filter), presentations, invited talks
- `papers/*.html` — one highlight page per featured paper (approach, charts, findings)
- `experience.html` — professional experience, education, certification & training, skills
- `teaching.html` — teaching experience, courses, teaching approach, mentoring, outreach

## Publish on GitHub Pages
1. Create a repository. For the address `https://USERNAME.github.io/`, name it `USERNAME.github.io`; any other name gives `https://USERNAME.github.io/REPO-NAME/`.
2. Upload everything in this folder (keep the folder structure, including the hidden `.nojekyll` file) to the repository root.
3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. The site is live in about a minute at the address above.

## Included files you may want to update later
- **Photo:** `assets/img/profile.jpg` (square image works best).
- **Email:** the site uses `kamila.dilimulati@slu.edu`. To change it, find-and-replace that address in all `.html` files.

## Editing
Text lives directly in the HTML files; styles are in `assets/css/style.css`.
Charts are inline SVG drawn from the published numbers in each paper.

To add an original figure from a paper, put the image in `assets/img/` and add inside a page:
```html
<figure class="figure"><img src="../assets/img/fig.png" alt="..."><figcaption>Figure caption. Source: ...</figcaption></figure>
```
*Remote Sensing* (MDPI) and *ISPRS Annals* articles are CC BY, so figures can be reused with attribution. IEEE figures (IGARSS) need IEEE permission or an author-made version.
