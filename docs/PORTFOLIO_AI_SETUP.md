# Portfolio AI assistant setup

The portfolio chat widget calls the Supabase Edge Function `portfolio-assistant`. The model API key is read **only by the Edge Function**; it is never placed in frontend code or a `VITE_*` variable.

## 1. Connect the correct Supabase project

The repository currently does not have a verified Supabase project connection available through the connected account. Before deployment, choose the Supabase project that should own the portfolio backend and link this repository to that project. Do not reuse another product's database just because it is available.

Add these public client settings to the Vercel project for Preview and Production:

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | URL of the Supabase project selected for this portfolio |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | That project's publishable/anon key |

These values are intended for browser use. Never use a service-role key here. The portfolio's public content renders without them, but the AI assistant and retained admin/auth routes remain unavailable until the backend is configured.

## 2. Configure the model provider

Set these Edge Function secrets in the selected Supabase project:

| Secret | Required | Default / purpose |
| --- | --- | --- |
| `AI_API_KEY` | Yes | API key from your chosen OpenAI-compatible provider |
| `AI_BASE_URL` | No | Defaults to `https://generativelanguage.googleapis.com/v1beta/openai` |
| `AI_MODEL` | No | Defaults to `gemini-3.5-flash-lite` |
| `PORTFOLIO_ALLOWED_ORIGINS` | Recommended | Comma-separated exact production and preview origins, e.g. `https://benjamin-gillespie-portfolio.vercel.app` |

Add these under Supabase Dashboard → Edge Functions → Secrets. Do not commit real keys, paste them into frontend environment variables, or add them to GitHub.

## 3. Deploy the function

After authenticating the Supabase CLI and linking the selected project:

```sh
supabase link --project-ref YOUR_PORTFOLIO_PROJECT_REF
read -s AI_API_KEY
export AI_API_KEY
supabase secrets set AI_API_KEY="$AI_API_KEY" AI_BASE_URL="https://api.openai.com/v1" AI_MODEL="gpt-4o-mini" PORTFOLIO_ALLOWED_ORIGINS="https://benjamin-gillespie-portfolio.vercel.app"
unset AI_API_KEY
supabase functions deploy portfolio-assistant
```

If you use a provider other than OpenAI, confirm that it supports the OpenAI Chat Completions request format and set `AI_BASE_URL` and `AI_MODEL` accordingly. The CLI command above reads the key without echoing it and avoids putting the literal key in shell history.

## Behaviour and security

- The browser invokes the Supabase function using the project's public/anon client; the provider key stays server-side.
- JWT verification is explicitly enabled for the function.
- The function accepts only POST requests and validates message roles, message count and message length.
- The assistant is grounded in the public profile and project information included in its system context. It is instructed not to invent credentials or experience.
- Configure `PORTFOLIO_ALLOWED_ORIGINS` to the exact deployed site origins before enabling public traffic. CORS is a browser control, not a substitute for abuse protection; add provider-side usage limits and monitoring before promoting the assistant widely.
- Until the Supabase project is configured, the Edge Function is deployed and `AI_API_KEY` is set, the widget will show an unavailable message.


## Gemini configuration

The default provider is Google's OpenAI-compatible Gemini endpoint. Set `AI_API_KEY` to a Gemini API key from Google AI Studio. `AI_BASE_URL` and `AI_MODEL` are optional because the function defaults to `https://generativelanguage.googleapis.com/v1beta/openai` and `gemini-3.5-flash-lite`. Keep the key only in Supabase Edge Function secrets.
