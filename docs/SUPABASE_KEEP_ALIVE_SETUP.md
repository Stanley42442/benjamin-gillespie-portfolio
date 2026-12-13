# Portfolio Supabase keep-alive and recovery

This repository mirrors the recovery pattern used by CyberWiki.

## What it does

The GitHub Actions workflow runs twice daily (08:37 and 19:14 UTC) and can also be started manually.

1. Calls the keep-alive Edge Function. It authenticates with a dedicated token and writes the current timestamp to a single-row database table using the project's server-side secret key.
2. If that fails, performs a read-only REST request against the same table.
3. If both checks fail, calls the Supabase Management API restore endpoint for project dzqxlmvelmhexbtsogyn.
4. Checks the Edge Function every 20 seconds for up to five minutes and fails the workflow if the database does not recover.
5. Pings the Vercel site if FRONTEND_URL is configured.

Supabase Free projects can pause after seven days of insufficient database activity. Regular activity can prevent inactivity pausing; if the project has already paused, the Management API restore step attempts to resume it. Supabase only permits restoration within its documented 90-day restore window.

## Supabase setup

The migration creates public.keep_alive_log, seeds one row, enables RLS, and permits anonymous SELECT only. Anonymous users cannot write to the table. The Edge Function uses the project's built-in SUPABASE_SECRET_KEYS.default server secret to update the row.

Set a strong random KEEP_ALIVE_TOKEN in Supabase Dashboard -> Edge Functions -> Secrets. Generate one with:

    openssl rand -hex 32

Deploy the keep-alive Edge Function. Its gateway JWT verification is disabled because it authenticates the dedicated x-keep-alive-token header itself. Do not remove that application-level check.

## GitHub Actions repository secrets

Add these under GitHub -> Settings -> Secrets and variables -> Actions -> New repository secret:

| Secret | Value |
| --- | --- |
| SUPABASE_URL | https://dzqxlmvelmhexbtsogyn.supabase.co |
| SUPABASE_PUBLISHABLE_KEY | The portfolio project's active publishable key |
| KEEP_ALIVE_TOKEN | The exact same random token configured in Supabase |
| SUPABASE_ACCESS_TOKEN | A Supabase Personal Access Token with permission to restore this project |
| FRONTEND_URL | https://code-fix-hub.vercel.app (or the final production domain) |

The publishable key is intended for public clients; the keep-alive token and Management API token are secrets. Never commit either token.

## Manual verification

After the secrets are saved, open Actions -> Keep Personal Portfolio Supabase Alive -> Run workflow. A successful run should show HTTP 200 for the Edge Function, a successful Vercel response, and a completed workflow.

A scheduled GitHub Action cannot guarantee recovery if GitHub Actions is disabled, the Management API token expires or is revoked, the project is removed, or the 90-day restore window has passed. Keep the Supabase owner email alerts enabled as a second signal.
