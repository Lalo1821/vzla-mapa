import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

// Client is ready for Fase 1 — not used in Fase 0.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
