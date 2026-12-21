# Cloudflare Workers deployment

This project deploys as a Cloudflare Worker with static assets through vinext's Cloudflare adapter. The deployment configuration is in `cloudflare.config.ts`; the GitHub Actions workflow deploys every push to `main`.

## First deployment

1. In Cloudflare, create an API token that can deploy Workers for the target account.
2. In the GitHub repository, add these Actions secrets:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
3. In Cloudflare Workers & Pages, open the `ashish-shukla-web` Worker settings and add the application variables and secrets below. Keep credentials as secrets.
4. In Workers Builds, leave **Build command** empty and set **Deploy command** to `npm run deploy:vinext`. The deploy script builds and deploys the app itself. Push to `main`, or run **Deploy to Cloudflare Workers** from the repository's Actions tab.

For a local deployment, use Node.js 22.19.0 or newer in the 22.x line, authenticate the Cloudflare CLI with `npx cf auth login`, then run `npm run deploy:vinext`. You can check the Worker config without deploying by running `npx cf workers types`.

## Worker variables and secrets

Set these under the Worker settings before relying on the corresponding features:

| Name | Type | Used for |
| --- | --- | --- |
| `GROQ_API_KEY` | Secret | AI assistant replies |
| `GROQ_MODEL` | Variable (optional) | Defaults to `openai/gpt-oss-20b` |
| `CONTACT_RECEIVER_EMAIL` | Variable | Contact form recipient |
| `CONTACT_SENDER_EMAIL` | Variable | Contact form sender address |
| `GMAIL_USER` | Secret | Gmail SMTP account |
| `GMAIL_APP_PASSWORD` | Secret | Google App Password, not the account password |
| `FACEBOOK_PAGE_ID` | Variable | Facebook feed |
| `FACEBOOK_PAGE_ACCESS_TOKEN` | Secret | Facebook feed access |
| `INSTAGRAM_ACCOUNT_ID` | Variable | Instagram feed |
| `INSTAGRAM_ACCESS_TOKEN` | Secret | Instagram feed access |
| `META_GRAPH_API_VERSION` | Variable | Meta Graph API version used by the social feeds |
| `NEXT_PUBLIC_SITE_URL` | Variable | Canonical site URL used in generated metadata |

Use `.env.example` as the name checklist for local development. Do not commit `.env.local`, `.dev.vars`, or real API keys.

## Build note

The production workflow builds on GitHub's Linux runner. The Cloudflare Vite plugin currently fails while loading its config in this project's Windows environment, before the app build starts. If the workflow fails, its Actions log will identify the remaining Cloudflare or app build issue.
