# Ahmed Mohamed Hamed — Portfolio Website

A lightweight, no-build portfolio site. Pure HTML/CSS/JavaScript — just open the
files in a browser or host them anywhere (GitHub Pages, Netlify, etc.).

## Open it
Double-click **`index.html`**. That's it — no server or install needed.

## Pages
| Page | File | What it is |
|------|------|-----------|
| Home | `index.html` | Intro + links to the 3 sections |
| Certificates | `certificates.html` | Grid of certificate cards |
| Certificate detail | `certificate.html?id=…` | One certificate + official link |
| Projects | `projects.html` | Grid of project cards |
| Project detail | `project.html?id=…` | Problem · Process · Solution · Result |
| Contact | `contact.html` | Service request / hiring form |

## How to edit content — you only touch ONE file
Open **`assets/js/data.js`**. Everything on the site comes from it:

- **Your intro / bio / stats** → the `profile` block
- **Add or change a certificate** → add a block to `certificates`
- **Add or change a project** → add a block to `projects`
  (each project uses the Problem / Process / Solution / Result fields)
- **Services shown on Contact** → the `services` block

To **add** an item, copy an existing `{ ... }` block, paste it, and edit the text.
Give each new item a unique `id` (lowercase, no spaces). Keep the commas between blocks.

### Certificate badges & photos
- Every certificate already shows a **built-in badge** (in `assets/img/badges/`),
  and clicking it opens the official certificate page (`verifyUrl`).
- To show your **real certificate photo/scan** instead, save it in `assets/img/`
  (e.g. `fmva.jpg`) — it automatically replaces the badge. If the file is missing,
  the badge is shown instead, so nothing ever breaks.

### Adding photos to a project
1. Save screenshots in `assets/img/projects/`.
2. In that project's block in `data.js`, list them under `images:` as
   `{ src: "assets/img/projects/your-file.png", caption: "..." }`.
3. Optionally set `pdf:` to a report path (e.g. `assets/docs/fpa-model.pdf`) to add
   a "View full model" button. Photos appear ABOVE the write-up; click to enlarge.

## Theming
Colors, fonts and spacing live at the top of `assets/css/styles.css` as CSS
variables (`--navy-800`, `--accent`, …). Change them once to re-skin the site.
A light/dark toggle is built into the header.

## Contact form
The form opens the visitor's email app pre-filled to your address (no server
needed). To collect submissions automatically later, wire the form to a service
like Formspree — ask and it can be added.

## Notes
- The projects are **placeholder templates** — replace them with your real work.
- The certificate "official copy" buttons currently point to the issuer's main
  site; replace each `verifyUrl` with your personal credential link.
