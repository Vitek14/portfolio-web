# Vitovt Yudin — Personal Portfolio

A static, single-page portfolio for a **Fullstack Developer**.
React 18 + Vite + TypeScript + Tailwind CSS + react-i18next (EN / RU) + framer-motion + lucide-react.
The production build is 100% static — no backend, no runtime API calls.

---

## 1. Run locally

```bash
npm install     # install dependencies
npm run dev     # start the Vite dev server → http://localhost:5173
```

Other scripts:

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Dev server with hot reload                          |
| `npm run build`     | Type-check (`tsc -b`) and build the static `dist/`   |
| `npm run preview`   | Serve the built `dist/` locally (production-like)    |
| `npm run lint`      | ESLint, zero warnings allowed                        |
| `npm run deploy`    | Build + deploy to Cloudflare Workers (wrangler)      |
| `npm run deploy:dry`| Build + validate the bundle without uploading        |
| `npm run preview:cf`| Build + serve through `wrangler dev` locally         |

Requirements: **Node.js 20.19+ / 22.12+** (Vite 8), npm 10+.

---

## 2. Project structure

```
.
├── index.html               # HTML shell, fonts, pre-paint theme script
├── package.json
├── postcss.config.js
├── tailwind.config.js       # design tokens: colours, radii, fonts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── wrangler.toml           # Cloudflare Workers static-assets config
├── public/
│   ├── favicon.svg
│   ├── voxon.png            # screenshot shown on the flagship project card
│   └── construction-project.png  # screenshot for the Construction Planner card
└── src/
    ├── App.tsx              # page composition
    ├── main.tsx             # React entry point
    ├── index.css            # Tailwind layers + base styles
    ├── components/          # reusable UI (Button, Card, Section, …)
    │   ├── Button.tsx
    │   ├── Card.tsx
    │   ├── FadeIn.tsx
    │   ├── LanguageSwitcher.tsx
    │   ├── Navbar.tsx
    │   ├── ProjectCard.tsx
    │   ├── Section.tsx
    │   ├── SkillPill.tsx
    │   ├── ThemeToggle.tsx
    │   └── icons/
    │       └── TelegramIcon.tsx  # brand glyph (lucide has no brand icons)
    ├── data/
    │   └── profile.ts        # ← ALL content lives here
    ├── hooks/
    │   ├── useActiveSection.ts
    │   ├── useReducedMotion.ts
    │   └── useTheme.ts
    ├── i18n/
    │   ├── index.ts          # i18next init, persistence, <html lang>
    │   └── locales/
    │       ├── en.json
    │       └── ru.json
    ├── lib/
    │   └── icons.ts          # lucide icon name → component registry
    └── sections/
        ├── About.tsx
        ├── BeyondCode.tsx
        ├── Contact.tsx
        ├── Contributions.tsx
        ├── Footer.tsx
        ├── Hero.tsx
        ├── Projects.tsx
        └── Skills.tsx
```

---

## 3. How to edit the content

### 3.1 Everything structural → `src/data/profile.ts`

This is the single source of truth. Edit it without touching a single JSX file:

* **Name / role** — `profile.name`, `profile.role`. Both can be overridden per
  language in the locale files (`profile.name`, `profile.role`); the values in
  `profile.ts` are used as the fallback.
* **Navigation items** — the `profile.nav` array (id must match a section id).
* **Contact links** — the `profile.contact` array (email, GitHub, LinkedIn).
  Set `href: null` to render a non-clickable card.
* **Skills** — the `profile.skillCategories` array. Each entry: a category, its
  icon name and a list of pills.
* **Projects** — the `profile.projects` array.
* **Open-source contributions** — the `profile.contributions` array (upstream
  repository, link, description).
* **Beyond code** — the `profile.beyondCode` array.

**Adding a project = adding one object to the array:**

```ts
{
  id: 'myNewProject',
  title: 'My New Project',
  descriptionKey: 'projects.items.myNewProject.description', // copy lives in the locale files
  stack: ['Django', 'React'],
  repoUrl: null,        // set a URL to show a "View code" link
  codeOnRequest: true,  // true → shows "Code available on request"
  featured: false,      // true → large highlighted card at the top
  badgeKey: null,       // e.g. 'projects.badges.flagship'
  icon: 'server',       // any key from src/lib/icons.ts
  image: '/my-shot.png', // optional screenshot (file must live in public/)
}
```

**Adding a contribution** — append one object to `profile.contributions` and
add the matching description/meta text to `contributions.items` in both locale
files:

```ts
{
  id: 'myRepo',
  repo: 'owner/my-repo',
  repoUrl: 'https://github.com/owner/my-repo',
  descriptionKey: 'contributions.items.myRepo.description',
  metaKey: 'contributions.items.myRepo.meta',
  icon: 'github',
}
```

**Repository links:** when `repoUrl` is set the card renders a **GitHub icon +
"View code"** link that opens the repository in a new tab. When `repoUrl` is
`null` the card shows *"Code available on request"* instead — that is the case
for the private Voxon repository.

**Project screenshots:** drop the image file into `public/` and point the
project's `image` field at it (e.g. `public/voxon.png` → `image: '/voxon.png'`).
The image is rendered as a cropped banner (`object-cover`, top-aligned) above
the card content, lazily loaded.

Icons come from `src/lib/icons.ts` (lucide-react). Add a new one there if you
need a name that is not registered yet.

### 3.2 All written copy → `src/i18n/locales/en.json` and `ru.json`

Every user-facing string is translated: navigation, headings, about text, skill
category names, project descriptions, notes, contact labels, footer, and
`aria-label`s. Both files share the exact same key structure.

When you add a project, add its text to **both** files:

```jsonc
// en.json
"items": {
  "myNewProject": { "description": "Short English summary of the project." }
}

// ru.json
"items": {
  "myNewProject": { "description": "Краткое описание проекта на русском." }
}
```

`profile.role` may also be overridden per language; the value in
`profile.ts` is used as the fallback.

### 3.3 Design tokens → `tailwind.config.js`

Colours (`page`, `surface`, `ink`, `accent`), radii, fonts and the max content
width are all defined there. Changing the accent colour is a one-line edit.

---

## 4. Language & theme persistence

* Language choice is stored in `localStorage` under **`portfolio-language`**
  (`en` by default) and `<html lang>` is updated on every change.
* Theme choice is stored under **`portfolio-theme`** (`light` / `dark`). On the
  very first visit the operating-system preference is used. An inline script in
  `index.html` applies the theme before the first paint, so there is no flash.

---

## 5. Build

```bash
npm run build
```

Output: **`dist/`** — a fully static site (`index.html`, hashed assets, favicon,
project screenshot). Preview it locally with:

```bash
npm run preview
```

---

## 6. Deploy to Cloudflare

### Option A — Cloudflare Workers (static assets) — recommended

The project ships a `wrangler.toml` that points Workers at the Vite build and
enables the SPA fallback.

```bash
npm install
npx wrangler login          # one-time authentication
npm run deploy              # = npm run build && wrangler deploy
```

The site is live at `https://portfolio-web.<your-subdomain>.workers.dev`.

`wrangler.toml`:

```toml
name = "portfolio-web"
compatibility_date = "2025-01-01"

[assets]
directory = "./dist"
not_found_handling = "single-page-application"
```

Useful variants:

```bash
npm run deploy:dry          # build + validate the bundle without uploading
npm run preview:cf          # build + run it locally through wrangler dev
```

> **Do not add `public/_redirects` with `/* /index.html  200` for a Workers
> project.** Workers parses that file and rejects the deploy with
> *"Invalid _redirects configuration — Infinite loop detected in this rule"*
> (error code `100324`), because the rule also matches `/index.html` itself.
> Use `not_found_handling = "single-page-application"` in `wrangler.toml`
> instead — it is the supported way of doing the SPA fallback on Workers.

### Option B — Cloudflare Pages (Git-connected)

1. Push the project to GitHub/GitLab/Bitbucket.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**.
3. Select the repository and the branch (e.g. `main`).
4. Build settings:

   | Setting            | Value        |
   | ------------------ | ------------ |
   | Framework preset   | **Vite**     |
   | Build command      | `npm run build` |
   | Build output directory | `dist`  |
   | Root directory     | *(repository root)* |
   | Node.js version    | `22` (env var `NODE_VERSION`) |

5. **Save and Deploy** → live on `https://<project>.pages.dev`.

Vite 8 requires Node `^20.19.0 || >=22.12.0`; if the build image defaults to
an older Node, set the environment variable `NODE_VERSION` to `22`.

### Option C — Cloudflare Pages (direct upload)

```bash
npm run build
```

Dashboard → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**,
then drag the **contents of `dist/`** (not the folder itself).

### SPA routing fallback

This site is a single page with anchor navigation, so `/#projects` and friends
are handled by the browser.

* **Workers** — already configured via `not_found_handling =
  "single-page-application"` in `wrangler.toml` (see the warning above).
* **Pages** — enable **Settings → Pages → Functions & routing → "Single-page
  application"** in the dashboard. Do **not** also ship a `public/_redirects`
  file: it conflicts with the Workers setup and is rejected on Workers deploys.

### Headers & caching (optional)

Cloudflare serves `/assets/*` (hashed filenames) with a long-lived cache policy
by default. To set custom headers, add a `public/_headers` file:

```
/assets/*
  Cache-Control: public, max-age=31536000, immutable
```

---

## 7. Accessibility & performance notes

* Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`,
  ordered heading levels, a "skip to content" link.
* All icon-only buttons carry `aria-label`s; the language switcher uses
  `aria-pressed`, the mobile menu uses `aria-expanded` / `aria-controls`.
* Visible focus rings on every interactive element.
* `prefers-reduced-motion` is respected: fade-ins are disabled and the page
  stops smooth-scrolling.
* Responsive from 375 px up; no horizontal overflow at 375 / 768 / 1024 / 1280 px.
  The desktop navigation appears from 1024 px, below that a full-screen menu is used.
* One accent colour, one font (Inter), no gradients or glassmorphism.
