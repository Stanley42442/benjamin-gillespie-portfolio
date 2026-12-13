import { createClient } from "npm:@supabase/supabase-js@2";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "apikey, x-keep-alive-token",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
};

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers });
  }

  const expected = Deno.env.get("KEEP_ALIVE_TOKEN");
  const supplied = request.headers.get("x-keep-alive-token");
  if (!expected || !supplied || supplied !== expected) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers });
  }

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
    const secretKey = secretKeysRaw
      ? JSON.parse(secretKeysRaw).default
      : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !secretKey) throw new Error("Supabase server credentials are unavailable.");

    const admin = createClient(url, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await admin
      .from("keep_alive_log")
      .upsert({ id: 1, last_ping: new Date().toISOString() }, { onConflict: "id" })
      .select("id,last_ping")
      .single();
    if (error) throw error;

    console.log("[keep-alive] Database activity recorded", data.last_ping);
    return Response.json({ ok: true, timestamp: data.last_ping }, { status: 200, headers });
  } catch (error) {
    console.error("[keep-alive] Failed to record database activity", error);
    return Response.json({ ok: false, error: "Database keep-alive failed." }, { status: 500, headers });
  }
});
