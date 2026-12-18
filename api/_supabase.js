// Shared helper (the underscore keeps Vercel from turning this file into a public route).
// Reads the Supabase address and the server-only key from Vercel's environment settings.
module.exports = function supabaseConfig() {
  const url = String(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/+$/, '');
  const key = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '');
  return { url, key, ok: Boolean(url && key) };
};
