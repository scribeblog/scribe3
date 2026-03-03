// Supabase Configuration
// Supabase configuration — read only from environment variables.
// Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your local .env (for dev)
// and in Vercel Project Settings (Environment Variables) for production.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  // Warn in dev to help the developer; avoid exposing keys in source code.
  // In production, Vercel env vars should be configured instead.
  console.warn('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY — set them in .env or Vercel settings.');
}

export const COLORS = {
  warmYellow: '#F4C95D',
  softBlue: '#6B8FBF',
  forestGreen: '#2F5D50',
  mutedRed: '#C06C6C',
  offWhite: '#F7F5F2',
};