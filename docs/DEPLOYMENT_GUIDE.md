# Deployment Guide

## Frontend on Vercel

1. Import `Stanley42442/code-fix-hub` into Vercel.
2. Select the Vite framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Add these environment variables for the relevant Vercel environments:

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | URL of the Supabase project connected to this site |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable/anon key used by the browser client |

5. Deploy the site. The `vercel.json` rewrite supports client-side routing.

Do not add a Supabase service-role key or AI provider key to Vercel frontend variables. The browser only needs the public Supabase project URL and publishable key.

## AI assistant backend

The chat widget calls the Supabase Edge Function `portfolio-assistant`. Follow [PORTFOLIO_AI_SETUP.md](PORTFOLIO_AI_SETUP.md) to configure the provider key as a Supabase secret and deploy the function.

Set `PORTFOLIO_ALLOWED_ORIGINS` to the exact production site origin and any preview origins you intend to support.

## Existing admin routes

The existing `/auth` and `/admin` routes and their Supabase role controls are retained from the original application for compatibility. They are not linked from the public portfolio navigation. Do not remove the existing role protections or expose admin credentials in frontend code.
