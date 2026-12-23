# NorthStar AdStudio

Personal advertising studio. No subscriptions, no GitHub Actions, no paid model fallback.

## Deploy
In Cloudflare Workers & Pages create a Pages project using Git integration, select amiddlebrook/AdStudio, production branch main, framework None, no build command, output directory public. Pages Functions are in functions/.

Protect ALL production and preview hostnames with Cloudflare Access, allowing only your email. Do not configure AI secrets until access is enforced; disable or protect alternate hostnames. The repository is public: never commit keys or personal brand data.

Set encrypted environment secret OPENROUTER_API_KEY using a free-only OpenRouter account/key; set OWNER_EMAIL to your Access identity. Optional FREE_MODELS is a comma-separated list of :free model IDs or openrouter/free. Keep provider spending disabled. Free quotas and availability vary.

## Implemented
Brand profile stored locally, canvas creative editor, image upload, three export sizes, two layouts, PNG export, AI marketing director endpoint, campaign economics calculator.

## Not implemented
Generative image/video, live competitor research, real campaign deployment, D1 synchronization, trained creative performance prediction. No claim of competitor parity.

Deployment and browser integration testing still required.
