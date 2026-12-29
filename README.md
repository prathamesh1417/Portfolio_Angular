# Prathamesh Parmar: developer portfolio

A multi-page portfolio site built with Angular 19, using standalone components, signals, the Angular Router and reactive forms. All content comes from one typed data file, so updating your resume details updates every page, card and filter at once.

## Run locally

Requires Node.js 18.19 or later (20 or 22 recommended).

```bash
npm install
npm start            # dev server at http://localhost:4200
```

## Build

```bash
npm run build        # output: dist/portfolio-app/browser
```

## Deploy

Upload the contents of `dist/portfolio-app/browser` to any static host. Because the site uses real URLs like `/projects/yard-management`, the host has to send unknown paths to `index.html`:

- **Netlify:** already handled by `public/_redirects`.
- **Vercel:** add a `vercel.json` containing `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.
- **GitHub Pages:** build with `npx ng build --base-href /REPO-NAME/`, then copy `index.html` to `404.html` in the output folder.
- **Azure Static Web Apps:** add `staticwebapp.config.json` containing `{ "navigationFallback": { "rewrite": "/index.html" } }`.

## Updating content

Edit **`src/app/data/portfolio.data.ts`**. It holds:

| Export | Feeds |
|---|---|
| `profile` | Hero, About, Contact, footer, resume links, SEO URLs |
| `socialLinks` | Hero, footer, Contact |
| `skills` | Skills page and the Home technology grid (`core: true`) |
| `sources` | The "Used in" links on skills and achievements |
| `experiences` | Experience timeline |
| `projects` | Projects list, filters, detail pages, related projects, Home featured projects (`featured: true`) |
| `achievements` | Achievements page and Home results |
| `education`, `certifications`, `trainings` | Education page |

- **New project:** add an object to `projects` with a new `slug`. It gets a card, filter entries and a page at `/projects/<slug>` automatically. Also add its URL to `public/sitemap.xml`.
- **New resume:** replace the PDF in `public/resume/` and update `profile.resumeFile` and `profile.resumeFileName`.

## Before you go live: placeholders to fill in

1. **Your domain.** Replace `https://your-domain.example` in `portfolio.data.ts` (`siteUrl`), `src/index.html` (canonical and `og:url`), `public/robots.txt` and `public/sitemap.xml`.
2. **GitHub.** No GitHub link was supplied. Uncomment the example in `socialLinks`.
3. **Profile photo.** None was supplied, so the hero uses the container-stack graphic. A photo can be added to the hero in `home.component.ts`.
4. **Contact form delivery.** See below.
5. **About page wording.** The About page is written from your resume facts. Read it and adjust the phrasing so it sounds like you.

## Contact form

The form validates name, email, subject and a message of at least 20 characters, and shows clear error and success states.

- **Default (no setup):** submitting opens the visitor's email app with the message filled in and addressed to you. The site stores nothing and sends nothing itself. A "Copy message" button covers visitors with no email app set up.
- **Real delivery:** create a free form endpoint, for example at formspree.io, and put its URL in `profile.contactFormEndpoint`. The form then POSTs `{ name, email, subject, message }` as JSON and shows "Message sent" or an error. This path is implemented but has not been tested against a live endpoint.

## Pages and routes

| Route | Page |
|---|---|
| `/` | Home: hero, highlights, results, technologies, featured projects, career timeline, call to action |
| `/about` | About me |
| `/skills` | Skills with search, category filter and an "only skills used in described work" toggle |
| `/experience` | Expandable timeline with problem, approach and result notes |
| `/projects` | Featured projects, plus all projects with search, category and technology filters |
| `/projects/:slug` | Project detail with breadcrumb, related projects and back link (4 projects) |
| `/achievements` | Measured results and technical contributions |
| `/education` | Degree, certification, training |
| `/resume` | PDF viewer with Download and Open in new tab |
| `/contact` | Contact details with Copy buttons, plus the contact form |
| `**` | 404 page |

## Features

- **Themes:** dark by default, with a light theme. The choice is saved in localStorage and applied before Angular starts, so there's no flash.
- **Navigation:** sticky header with active route highlighting, a mobile menu (closes on route change or Esc), breadcrumbs on inner pages and a back-to-top button.
- **Motion:** fade on route change, gentle reveal on scroll and hover lift on cards. All of it is turned off under `prefers-reduced-motion`.
- **Accessibility:** skip link, semantic landmarks, labelled controls, `aria-pressed` filter chips, `aria-expanded` toggles, live result counts, visible focus rings, and focus moves to the first invalid form field.
- **SEO:** a title, description, canonical URL and Open Graph/Twitter tags for each route; Person structured data (JSON-LD); `robots.txt`; `sitemap.xml`.
- **Performance:** every page is lazy-loaded and fonts are bundled locally (no Google Fonts request). The initial bundle is about 88 kB transferred.

## Folder structure

```
public/                      static files: resume PDF, robots.txt, sitemap.xml, _redirects
src/
  index.html                 meta tags, JSON-LD, early theme script
  styles.scss                design tokens (dark and light) and shared styles
  app/
    app.component.ts         shell: skip link, header, routed page, footer
    app.config.ts            router setup (input binding, scroll restoration)
    app.routes.ts            lazy routes with SEO data
    models/                  TypeScript interfaces for all content
    data/                    portfolio.data.ts, the only file to edit for content
    core/services/           PortfolioService, ThemeService, SeoService
    core/directives/         RevealDirective (scroll reveal)
    layout/                  header, footer, back-to-top
    shared/components/       page band, breadcrumb, project card, achievement card, contact form
    pages/                   one component per route
```

## Known limitations

- **Resume preview on phones:** some mobile browsers won't show PDFs inside a page. The Resume page offers Download and Open in new tab for that case.
- **Skill descriptions:** skills listed on your resume but not tied to a described job or project show "Listed on resume" instead of "Used in". There are no proficiency bars, because nothing supplied measures proficiency.
- **Not included:** skills and projects named in the brief but not on the resume (Bootstrap, RxJS, Visual Studio, Gate Operations/EIR, Cargo Warehouse Management as a separate project). Add them to the data file if they apply.
