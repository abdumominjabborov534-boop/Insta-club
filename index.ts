// Supabase Edge Function: validates Telegram Mini App initData.
// Set BOT_TOKEN as a Supabase Edge Function secret. Never put the bot token in frontend code.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

async function hmac(key: Uint8Array, data: string) {
  const cryptoKey = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(data)));
}
function hex(bytes: Uint8Array) { return [...bytes].map(b => b.toString(16).padStart(2, "0")).join(""); }

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });

  try {
    const { initData } = await req.json();
    const botToken = Deno.env.get("BOT_TOKEN");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    if (!botToken) throw new Error("BOT_TOKEN secret is not configured");
    if (typeof initData !== "string" || !initData) throw new Error("Telegram initData is missing");

    const params = new URLSearchParams(initData);
    const receivedHash = params.get("hash");
    if (!receivedHash) throw new Error("Telegram hash is missing");
    params.delete("hash");
    const dataCheckString = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k,v]) => `${k}=${v}`).join("\n");

    const secretKey = await hmac(new TextEncoder().encode("WebAppData"), botToken);
    const calculatedHash = hex(await hmac(secretKey, dataCheckString));
    if (calculatedHash !== receivedHash) throw new Error("Telegram signature is invalid");

    const authDate = Number(params.get("auth_date") || 0);
    if (!authDate || Math.floor(Date.now()/1000) - authDate > 86400) throw new Error("Telegram login data has expired");

    const userJson = params.get("user");
    if (!userJson) throw new Error("Telegram user data is missing");
    const user = JSON.parse(userJson);
    if (!user.id) throw new Error("Telegram user ID is missing");

    const supabase = createClient(supabaseUrl, serviceKey);
    const ownerId = Deno.env.get("OWNER_TELEGRAM_ID") || "";
    const username = user.username ? `tg_${user.username}` : `tg_${user.id}`;
    const displayName = [user.first_name, user.last_name].filter(Boolean).join(" ") || "INSTA CLUB foydalanuvchisi";

    const { data: profile, error } = await supabase.from("profiles").upsert({
      telegram_id: user.id,
      username,
      display_name: displayName,
      avatar_url: user.photo_url || null,
      is_owner: String(user.id) === ownerId,
      updated_at: new Date().toISOString()
    }, { onConflict: "telegram_id" }).select("id, telegram_id, username, display_name, avatar_url, is_owner").single();
    if (error) throw error;

    return new Response(JSON.stringify({ ok: true, profile }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 400, headers: { ...cors, "Content-Type": "application/json" }
    });
  }
});