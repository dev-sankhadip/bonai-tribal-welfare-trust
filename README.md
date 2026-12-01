# Bonai Tribal Welfare & Development Trust

Responsive, frontend-only website built with React, Vite and React Router. The production build includes prerendered HTML for each main route, a static 404 page, sitemap and robots file.

## Run locally

```sh
npm install
npm run dev
```

## Build and deploy

Set `VITE_SITE_URL` to the canonical production origin before building (the default `https://example.org` is a reserved placeholder):

```sh
VITE_SITE_URL=https://your-domain.example npm run build
```

The build creates static HTML for each main route, plus `dist/404.html`, `dist/sitemap.xml` and `dist/robots.txt`. Deploy the contents of `dist/` to a static host; no server or database is required.

### Netlify

1. Push this project to a Git provider and import the repository in Netlify.
2. Set the build command to `npm run build` and the publish directory to `dist`.
3. Add `VITE_SITE_URL` in the site's environment variables, using the final HTTPS origin (for example, `https://your-domain.example`).
4. Deploy, connect your domain in **Domain management**, and enable HTTPS.

### Vercel

1. Push this project to a Git provider and import the repository in Vercel.
2. Choose **Other** as the framework preset, set the build command to `npm run build`, and set the output directory to `dist`.
3. Add `VITE_SITE_URL` in the project's environment variables for the production environment.
4. Deploy, add your domain in **Settings → Domains**, and enable HTTPS.

For another static host, run the build locally and upload the contents of `dist/`. Ensure it serves each route's `index.html` (for example, `/about/`) and uses `404.html` for unknown paths. Use **Preview production build** locally before deployment:

```sh
npm run build
npm run preview
```

After deployment, check the home page and each route directly, test the contact links, and verify that `/sitemap.xml`, `/robots.txt` and the custom 404 page are served correctly. If you change the domain, rebuild with the updated `VITE_SITE_URL` so canonical links and the sitemap match the live site.

## Content and launch notes

- The supplied `Tribal Welfare & Development Trust - Copy2.docx` was used for the Trust's stated charitable objects, initial priorities, initial area of operation and guiding principle. These are objectives from the deed, not evidence that programmes have been delivered.
- Contact address, phone number and email are maintained in `src/data/site.js`. The document does not establish registration or approval details, project outcomes or impact figures; do not imply these without separate verification.
- Trustee names and roles are published from the deed's first-trustee schedule, as requested. Residential and family addresses are excluded. The Vice-President's name is spelled differently in two parts of the source; the site follows the detailed schedule spelling, “Punachandra Hansda.” Confirm the spelling and current trustee roles before launch.
- The document's execution/approval status should be verified before making legal-status claims. The site describes deed provisions and stated intentions; it does not confirm registration, approvals, current programme delivery or achieved impact.
- Gallery and page imagery currently uses illustrative Unsplash stock photography, not documentary images of the Trust or its activities. Replace with authorised, optimised photos before representing them as organisational work.
- The contact form performs browser-side validation only. It does not send or store submissions; connect it to an approved form service before inviting public enquiries through the form.
- Review the canonical origin and social preview image before launch.
