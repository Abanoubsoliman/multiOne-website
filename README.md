# The MultiOne — website

Marketing site for The MultiOne (automation and networking, Cairo and Dubai).

Next.js 14 (App Router, static export) + TypeScript + Tailwind CSS. The build produces a plain
static site in `out/`: HTML, CSS, JS and images, no server needed.

- English at `/`, Arabic at `/ar` (real routes, so both languages are indexable).
- Brand colours come from the logo: blue `#0A75BB`, greys `#71706F` / `#3D3D3C`.
- Contact form goes through EmailJS. If the keys are missing or sending fails, the form opens the
  visitor's mail app with the message already written, so an enquiry is never lost.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint
npm run typecheck
npx serve out      # preview the built site
```

Node 20 or newer.

## Environment

Copy `.env.example` to `.env.local`.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service that delivers the contact form |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template (variables: `from_name`, `from_email`, `reply_to`, `phone`, `subject`, `message`) |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used in metadata, sitemap and robots. Default `https://themultione.com` |
| `NEXT_PUBLIC_BASE_PATH` | Only for sub-path hosting, e.g. `/multiOne-website` on a GitHub Pages project site. Leave empty on a custom domain |

Without the three EmailJS values the site still works: the form falls back to a `mailto:` link.

## Deploy

The workflow in `.github/workflows/nextjs.yml` builds and publishes `out/` to GitHub Pages on every
push to `main`.

- Custom domain (`themultione.com`): leave the `BASE_PATH` repository variable unset.
- Project site (`abanoubsoliman.github.io/multiOne-website`): set the repository variable
  `BASE_PATH` to `/multiOne-website`, otherwise assets resolve to the domain root and 404.

Any other static host works too: upload `out/`.

## Where the content lives

| What | File |
| --- | --- |
| All copy, English and Arabic | `src/lib/dict.ts` |
| Company facts, phone numbers, address, brands, routes | `src/lib/site.ts` |
| Page metadata, Open Graph, structured data | `src/lib/metadata.ts` |
| Layout, sections | `src/views/*.tsx`, `src/components/*.tsx` |
| Routes | `src/app/**/page.tsx` — English at the root, Arabic under `src/app/ar/` |
| Photos | `public/images/stock/` — licensed stand-ins, see the README inside |

Arabic pages mirror the English ones: if you add a section, add the key to both halves of `dict.ts`
and to the Arabic route under `src/app/ar/`.

### Content rules

- No invented numbers. The three facts under the hero (two offices, six solution lines, one app)
  come from the company's own material. Do not add "projects delivered" or "years of experience"
  without a real figure from the owner.
- The stock photos are licensed stand-ins, not photos of MultiOne projects. Replace them with real
  project photos at the same filenames when available, and update the note in
  `public/images/stock/README.md`.
- The Dubai office has no published street address, so the site lists the Dubai phone only.

## Decisions taken in the December 2026 review

These were judgement calls made without asking, each reversible:

1. **Language in the URL.** Arabic moved from a client-side toggle (localStorage) to `/ar` routes.
   Both languages are now crawlable and links can be shared in either language. The switch is a
   normal link; no stored preference.
2. **The `XX`/counted stats row was replaced** with the three verifiable facts. The old numbers
   (2 projects, 6 clients, 1 year) contradicted the note in the code that those figures are not
   published.
3. **"Address not yet available" was removed** from the Dubai block. The site now lists the Dubai
   phone and nothing it cannot back up.
4. **Contact form falls back to `mailto:`** instead of failing with an error when EmailJS is not
   configured.
5. **Reveal animations are opt-in** (`html.js` is set by an inline script before paint). With
   JavaScript off, or if hydration fails, the page shows all content instead of blank sections.
6. **Legal pages rewritten** to describe what this site actually does (EmailJS delivery, no
   analytics, no cookies) and translated into Arabic. They are a plain-language starting point, not
   legal advice: have a lawyer read them before relying on them.
7. **Single dictionary.** `dict.ts` and `dict-extra.ts` overlapped, and the second silently
   overrode the first. They are merged into one typed file.
8. **Deploy base path** is managed by `NEXT_PUBLIC_BASE_PATH` rather than by the Pages action
   patching `next.config.js`, so the same build works on a custom domain and on a project site.

## Still open

- Real project photography to replace the licensed stock images.
- A WhatsApp number for a floating chat button (not added: no number supplied).
- EmailJS keys (the form currently falls back to `mailto:`).
- A second look at the legal text by a lawyer, and the company's registration details if they want
  them in the footer.
- Optional: a projects/case-studies page once there are approved references to publish.
