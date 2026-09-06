import { createClient } from '@supabase/supabase-js';

// Hardcode keys for now to ensure it works immediately without .env setup issues
// In production, these should be in environment variables
export const SUPABASE_URL = 'https://zvafjufhonmtgbtxvwkd.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_MyqEl5jalhQ48fj0UV5s8A_rcTg7Unz'; // This is your public anon key

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  // This project uses its own anonymous user id rather than Supabase Auth.
  // Disabling auth persistence avoids stale browser auth state blocking public reads.
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
});
