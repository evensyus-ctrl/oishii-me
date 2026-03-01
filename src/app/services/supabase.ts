import { createClient } from '@supabase/supabase-js';

// Hardcode keys for now to ensure it works immediately without .env setup issues
// In production, these should be in environment variables
const supabaseUrl = 'https://zvafjufhonmtgbtxvwkd.supabase.co';
const supabaseKey = 'sb_publishable_MyqEl5jalhQ48fj0UV5s8A_rcTg7Unz'; // This is your public anon key

export const supabase = createClient(supabaseUrl, supabaseKey);
