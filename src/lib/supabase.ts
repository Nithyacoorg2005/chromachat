import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface PhraseHistory {
  id: string;
  phrase: string;
  object_detected?: string;
  created_at: string;
  is_favorite?: boolean;
  is_custom?: boolean;
}
