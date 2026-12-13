# Portfolio AI assistant setup

The portfolio chat widget calls the Supabase Edge Function `portfolio-assistant`. The model API key is read **only by the Edge Function**; it is never placed in frontend code or a `VITE_*` variable.

## Configure the provider

Set these Edge Function secrets in the Supabase project connected to this site:

| Secret | Required | Default / purpose |
| --- | --- | --- |
| `AI_API_KEY` | Yes | API key from your chosen OpenAI-compatible provider |
| `AI_BASE_URL` | No | Defaults to `https://api.openai.com/v1`; change for a compatible provider |
| `AI_MODEL` | No | Defaults to `gpt-4o-mini`; set the model supported by your provider |
| `PORTFOLIO_ALLOWED_ORIGINS` | Recommended | Comma-separated exact production and preview origins, e.g. `https://your-domain.vercel.app,https://your-domain.com` |

Do not commit real keys, paste them into frontend environment variables, or add them to GitHub.

## Deploy the function

From a trusted environment with the Supabase CLI authenticated and linked to the correct project:

```sh
supabase secrets set AI_API_KEY=your_key_here AI_BASE_URL=https://api.openai.com/v1 AI_MODEL=gpt-4o-mini PORTFOLIO_ALLOWED_ORIGINS=https://your-domain.vercel.app
supabase functions deploy portfolio-assistant
```

If you use a provider other than OpenAI, confirm that it supports the OpenAI Chat Completions request format and set `AI_BASE_URL` and `AI_MODEL` accordingly.

## Behaviour and security

- The browser invokes the Supabase function with the project's public/anon client; the provider key stays server-side.
- The function accepts only POST requests and validates message roles, message count and message length.
- The assistant is grounded in the public profile and project information included in its system context. It is instructed not to invent credentials or experience.
- Configure `PORTFOLIO_ALLOWED_ORIGINS` to the exact deployed site origins before enabling public traffic. CORS is a browser control, not a substitute for abuse protection; add provider-side usage limits and monitoring before promoting the assistant widely.
- Until `AI_API_KEY` is configured and the function is deployed, the widget will show a setup/unavailable message.
