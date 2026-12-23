# NorthStar AdStudio

Personal advertising studio. Cloudflare native Git deployments, no GitHub Actions.

## Cloudflare Pages
Connect amiddlebrook/AdStudio, branch main, framework None, no build command, output directory public.
Add Workers AI binding named AI in project settings.
Add encrypted ADMIN_PASSWORD secret (random, at least 16 characters, preferably 32).
Use HTTPS. The password authorizes AI requests; static pages remain public unless separately protected. Brand data is stored in the browser, not in GitHub.
No OpenRouter key or email is required. Existing unused secrets may be removed.
Workers AI uses the account's inference allowance; keep the account on the free plan to avoid paid usage. Model availability may vary.

## Current functionality
Brand profile, canvas ad editor, image upload, three export sizes, two layouts, PNG export, native AI marketing director, campaign economics.

## Remaining
D1 persistence and session authentication, rate limiting, generative image/video, competitor research, real campaign deployment, creative performance prediction.
Deployment and browser integration testing still required.
