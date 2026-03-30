import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function hasRequiredSupabaseConfig(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

let supabaseClientInstance: SupabaseClient | null = null;

if (hasRequiredSupabaseConfig()) {
  supabaseClientInstance = createClient(supabaseUrl!, supabaseAnonKey!);
}

export const supabase = supabaseClientInstance;
