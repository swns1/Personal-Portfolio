# Sean Wesley Salapare | OJT portfolio

A personal portfolio for a BS Information Technology student majoring in Business Analytics at Batangas State University. Sean is seeking a 500-hour internship starting January 2027 across data analytics, AI/ML, software engineering and related IT roles.

## Featured work

- **Ash** is an individual, AI-assisted Windows desktop assistant project. Its case study includes a scripted command simulation, privacy boundaries and results from a single-speaker, 50-command study.
- **SLIS** is a three-person school operations capstone. Its case study covers the shared service architecture, learner analytics and applicant workflows, with demonstration captures and separate attribution for personal contributions and team outcomes.

## Run locally

Use Node.js 24.x and npm. From the repository root run:

~~~sh
npm ci
npm run dev
~~~

Open the local URL printed by Next.js. The App Router renders pages at build time. The application uses TypeScript, Tailwind CSS, local fonts, Motion for React, Lucide and next-themes. Content is under src/content, page composition under src/app and interactive components under src/components. Public assets and license notices live in public/.

## Validate and preview

~~~sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium firefox webkit
npm test -- --workers=3
npm audit
npm run preview
~~~

The build produces out/. The Playwright suite starts its own static preview on port 4173, so stop any existing preview on that port before running tests. Tests cover keyboard interaction, theme and motion preferences, responsive layouts and accessibility using axe. On Linux CI, use Playwright's install --with-deps option when system browser libraries are missing.

## Deployment configuration

Use Vercel Hobby, repository root, framework preset Other, Node 24.x, npm ci, npm run build and output directory out. The static site uses directory indexes, a custom 404.html, local assets and Vercel CDN compression. The root vercel.json defines routing preferences, browser security headers and long-lived caching for fingerprinted assets. Ordinary files use the host's revalidation defaults.

Set the Production build variable SITE_ORIGIN to the confirmed bare HTTPS portfolio origin before building. It drives canonical and social URLs, structured data and sitemap generation. Keep it unset for local development. The local preview uses gzip sidecars. The host build uses edge negotiation. Publication is owner-controlled.

## Press Room Technology Edition

The homepage and case studies share an editorial motion system. Native section scrolling, the simulated Ash pipeline, SLIS service selection and the skills marquee respect motion preferences. The circuit cover is a compressed derivative of original generated artwork. SLIS captures use demonstration records. Keep the local design prototypes outside the publication inventory.

The established public address is https://personal-portfolio-two-sable-42.vercel.app. The build maps the original example origin to this address. An explicitly configured replacement HTTPS origin takes precedence.
