# ISAA website

The website of the Irish Student Archery Association — `student.archery.ie`.

Next.js (App Router) + TypeScript + Tailwind CSS, exported as a static site and hosted on GitHub Pages. No CMS, no database, no analytics, no third-party scripts.

- **Updating content** (clubs, events, documents, committee): see [CONTENT.md](CONTENT.md). No developer needed.
- **Specification**: [SPEC.md](SPEC.md) is the source of truth for scope and design decisions.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
npm run typecheck
```

Copy `.env.example` to `.env.local` to see placeholders rendered locally (the demo build). Without it, unsupplied content is hidden — the production default.

## Layout of the repository

```
app/            routes, layout, metadata files (sitemap, robots, icons, OG image)
components/     the small set of UI components
data/           ALL site content, as JSON — edit these to update the site
lib/            content helpers (placeholder guard, event date logic, nav)
types/          the data contracts for data/*.json
public/         served files: photos/, pdfs/, logo/
scripts/        asset preparation and the launch-gate check
assets/         original, unprocessed media as supplied (not served)
```

Static files are served from `public/` only. `assets/` holds the originals that `scripts/` process into `public/`.

## Placeholders and the launch gate

Unsupplied content is written into `data/*.json` as a bracketed sentinel such as `"[insert email here]"`. With `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true` these render as visible dashed placeholders; otherwise they are omitted. `.env.local` (copied from `.env.example`) turns them on for `npm run dev`, which is how to show the committee what is still missing. The public site never sets it.

To run the launch gate locally, override the local setting:

```bash
NEXT_PUBLIC_SHOW_PLACEHOLDERS= npm run build && npm run check:launch
```

The check fails if any `[insert`, `[VERIFY]` or `[CONTENT REQUIRED]` remains in the exported site (`out/`). The deploy workflow runs the same check and refuses to publish on a failure.

## Deploy

GitHub Pages, from [.github/workflows/pages.yml](.github/workflows/pages.yml). Every push to `main` builds the static export (`out/`), runs the launch gate and publishes it. It also rebuilds every Monday so past events drop out of "Upcoming", and can be run by hand from the Actions tab (*Run workflow*). There are no preview deployments: review changes locally with `npm run dev`.

**One-time setup:** repository *Settings → Pages → Build and deployment → Source: GitHub Actions*. Then push to `main` or run the workflow.

**Address:** until a custom domain is connected the site is served at `https://<owner>.github.io/<repo>/`. The workflow reads that address from GitHub and passes it to the build as `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_BASE_PATH`, so links, images and link previews work under the sub-path. Nothing needs setting by hand.

**Custom domain (`student.archery.ie`):**

1. Ask whoever runs Archery Ireland's DNS to replace the old site's A record for `student` with a CNAME record: `student.archery.ie` → `<owner>.github.io`. It has to be a DNS change, not a redirect, or visitors end up on the `github.io` address. The old site goes offline when this is done.
2. Recommended first: verify the domain for the GitHub organisation (*Organisation settings → Pages → Add a domain*), which gives a TXT record to add at the same time. This stops anyone else's GitHub Pages site claiming the subdomain.
3. Once the CNAME record is live (not before, or the `github.io` address starts sending visitors to the old site), go to the repository *Settings → Pages → Custom domain*, enter `student.archery.ie`, save, and tick *Enforce HTTPS* once the certificate is issued (it can take up to an hour).
4. Run the workflow again. The address it passes to the build is now `https://student.archery.ie` with no sub-path, and the old `github.io` address redirects there.

Files in `public/` are referenced with `asset()` from `lib/base-path.ts` wherever a plain `<a href>` or `next/image` uses them; `next/link` adds the base path by itself.

## Asset scripts

```bash
npm run assets:photos   # resize/convert the photographs in assets/media-photos → public/photos
npm run assets:og       # re-render public/og-image.png from scripts/og-image.html (needs Chrome)
```
