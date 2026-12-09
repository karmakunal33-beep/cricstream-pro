/* ============================================================================
   CRICSTREAM PRO — Shared Supabase Configuration (supabase-config.js)
   Requires: https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2 loaded first
   ============================================================================ */

const SUPABASE_URL = "https://txufiiovfcychyezmpfb.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_G8I_i0Zpvez3UGFFJy_PVA_MEBmqeUe";

if (!window.supabase || typeof window.supabase.createClient !== "function") {
  console.error("Supabase JS SDK not loaded. Ensure the CDN script is included before supabase-config.js.");
} else {
  window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

/**
 * Ensures a row exists for the authenticated user in `user_settings` (`id`, `email`).
 * Uses select-then-insert so existing `unlocked_themes`, `plan_expiry`, and match settings
 * are never overwritten on subsequent logins.
 */
async function ensureUserSettingsRow(user) {
  if (!window.supabaseClient || !user || !user.id) return null;

  const { data: existing, error: selectError } = await window.supabaseClient
    .from("user_settings")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (selectError) {
    console.warn("Could not check user_settings row:", selectError.message);
  }

  if (existing) {
    return existing;
  }

  const { data: inserted, error: insertError } = await window.supabaseClient
    .from("user_settings")
    .insert({
      id: user.id,
      email: user.email || "",
    })
    .select()
    .maybeSingle();

  // Ignore duplicate key conflict (23505) if created concurrently by a DB trigger or parallel request
  if (insertError && insertError.code !== "23505") {
    throw insertError;
  }

  return inserted;
}
