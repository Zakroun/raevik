# RAEVIK R01

Static Astro campaign for a fictional electric hypercar. Original creative references live in `references/`. The two supplied layouts cover the opening shot. The remaining chapters extend its typography, framing and orange details.

## Local workflow

Use Node 24 LTS and npm. Run `npm ci`, then `npm run dev`. For a production preview run `npm run build` followed by `npm run preview`.

Run `npm run check` for strict type checks. Install Chromium once with `npx playwright install chromium`, or point `CHROMIUM_PATH` at a compatible Chromium executable. Run `npm test` after building. Tests start a local preview on port 52792 and close it automatically.

## Production origin

Build with `npm run build` and serve `dist/` as static files. Set `SITE_URL` to the final HTTPS origin, for example `https://cars.example.org`, or expose Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` at build time. The explicit value takes precedence. A bare Vercel hostname gains HTTPS. Paths other than /, credentials, fragments, query strings and HTTP fail the build.

The origin supplies the canonical link, social URLs, sitemap and robots sitemap directive. Local builds without either variable leave absolute links out and produce an empty sitemap. Rebuild after setting or changing the domain. Verify the generated HTML, robots.txt and sitemap.xml before release.

## Design and behavior

- The page and feature coordinates (target x/y, then label x/y in percentages) live in `src/pages/index.astro`. The hero selects the portrait photograph by aspect ratio. Astro fingerprints the supplied WebPs. Cropped brand derivatives and font licenses live in `public/`.
- `src/styles/site.css` contains tokens, lighting and responsive layouts. `src/styles/motion.css` controls the opening sequence, scroll timelines, technical leaders and signature. Browsers without view timelines retain static sections and the opening reveal. Reduced motion disables choreography.
- Native links, details, radio inputs and scroll snapping work without scripts. The small client script adds menu dismissal and gallery controls.
- Space Grotesk and Barlow are bundled locally via Fontsource. No remote font or data services are required.

## Dependency review

The audited lockfile reports two high and three moderate findings in the Astro → SVGO tree. The underlying advisories affect CSS selector parsing/serialization and DOM traversal with hostile inputs. The installed SVGO and css-select ranges exclude the fixed major versions of css-what and domutils. npm suggests a breaking Astro downgrade. Keep build inputs trusted and review upstream fixes before accepting external SVGs. The static site has no upload workflow or server runtime and ships none of those parsers to browsers.
