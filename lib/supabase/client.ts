import { createBrowserClient } from "@supabase/ssr";

function readPublicConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return { url, key };
}

/** Returns a browser Supabase client when public env vars are configured, or null otherwise. */
export function createOptionalClient() {
  const { url, key } = readPublicConfig();
  if (!url || !key) return null;
  return createBrowserClient(url, key);
}

export function createClient() {
  const { url, key } = readPublicConfig();
  if (!url) throw new Error("NEXT_PUBLIC_SUPABASE_URL is missing.");
  if (!key) throw new Error("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY is missing.");
  return createBrowserClient(url, key);
}
