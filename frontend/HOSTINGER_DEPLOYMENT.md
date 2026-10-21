# Hostinger deployment : HTTPS and performance
## Frontend

1. Point the domain to the Hostinger website and enable its SSL certificate in
   hPanel before testing the HTTPS redirect.
2. Configure Hostinger to use the repository root as the application root,
   run `npm install` and `npm run build` there, and set the output directory to
   `frontend/dist`. The root build script installs the frontend workspace
   dependencies and delegates to Vite. Upload the **contents** of
   `frontend/dist` to the domain's document root (commonly `public_html`).
   The build includes `public/.htaccess`, which upgrades HTTP to HTTPS without
   changing the requested hostname, serves the React Router fallback, applies
   security/cache headers, and enables gzip where supported.
3. If the canonical domain differs, update the redirect host in
   `frontend/public/.htaccess`, `VITE_SITE_URL` in the production build
   environment, and the absolute URLs in the sitemap and HTML structured data
   before rebuilding.
4. The checked-in `frontend/.env.production` configures
   `VITE_SITE_URL=https://feedinguniversities.com` and
   `VITE_API_BASE_URL=https://feedinguniversities.com`. The latter requires
   Hostinger to proxy `/api` to the Node.js backend; the frontend `.htaccess`
   excludes `/api` from the React fallback but does not itself configure that
   proxy. Configure the proxy in Hostinger using the backend application's
   assigned upstream address, or set `VITE_API_BASE_URL` to the backend's
   HTTPS origin if it uses a separate domain. Rebuild after changing frontend
   environment variables; Vite embeds them in the static files. Do not deploy
   until the configured API origin routes `/api` to the backend.
5. Keep university PDF brochures in `frontend/public/Brochure/`. Add or
   update each university's available program choices in
   `frontend/src/data/universityBrochures.js`; the file names and letter case
   must match exactly. Rebuild and upload the resulting `dist/Brochure/`
   directory with the rest of `dist`.

## Node.js backend

1. Deploy the `backend` directory as a Hostinger Node.js application and use
   `npm start` as the start command.
2. Set `NODE_ENV=production` and `TRUST_PROXY_HOPS=1`. The API allows
   `https://feedinguniversities.com` through CORS. Set `FRONTEND_URL` only for
   additional trusted frontend origins; multiple origins can be
   comma-separated. `TRUST_PROXY_HOPS` must match the number of trusted
   Hostinger reverse proxies in front of the app; do not increase it without
   confirming the proxy topology.
3. Add the remaining application secrets from `backend/.env.example` through
   Hostinger's environment-variable settings. Do not upload `.env` files or
   expose backend secrets in frontend `VITE_*` variables. The local
   `backend/.env` is now ignored by Git; rotate any active credentials that
   were present in its previously tracked version before deployment.
4. Confirm the backend is reachable only through its HTTPS endpoint and that
   its certificate is valid. The API emits HSTS when Hostinger forwards the
   secure scheme to Node.

## After deployment

- Check that HTTP and `www` requests redirect to the canonical HTTPS domain.
- Confirm `/robots.txt`, `/sitemap.xml`, and direct nested-page refreshes work.
- Run PageSpeed Insights on the deployed home and universities pages on mobile
  and desktop. Field Core Web Vitals are measured after real users visit the
  deployed site; a local build cannot guarantee a passing CrUX score.
