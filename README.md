# Benjamin Gillespie — Personal Portfolio

A responsive personal portfolio showcasing Benjamin Gillespie's work across software development, backend engineering, AI integrations, automation and cybersecurity.

## Built with

- React + TypeScript
- Vite
- Tailwind CSS and custom responsive styles
- Supabase for the hosted backend and portfolio AI endpoint
- Vercel for frontend hosting

## Local development

```sh
npm ci
npm run dev
```

Build and type-check:

```sh
npm run build
npx tsc --noEmit -p tsconfig.app.json
```

## Environment

The frontend expects the Supabase project URL and publishable/anon key:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

These are public client configuration values; never put a service-role key or model-provider key in a `VITE_*` variable.

## AI portfolio assistant

The floating assistant uses the Supabase Edge Function `portfolio-assistant`. Configure the provider key and deploy the function using [the AI setup guide](docs/PORTFOLIO_AI_SETUP.md). The provider key must remain in Supabase Edge Function secrets.

## Deployment

Import this repository into Vercel using the Vite preset, configure the two frontend Supabase environment variables, and deploy. See [the deployment guide](docs/DEPLOYMENT_GUIDE.md).

## Project structure

- `src/pages/Index.tsx` — portfolio homepage
- `src/pages/Portfolio.css` — responsive portfolio design
- `src/components/PortfolioAssistant.tsx` — visitor-facing AI chat widget
- `supabase/functions/portfolio-assistant/` — server-side AI provider integration
- `docs/` — deployment and configuration guides
