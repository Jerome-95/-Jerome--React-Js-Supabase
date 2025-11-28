import { createClient } from "@supabase/supabase-js";
// you're project url link and anon key, can be found in the project settings in supabase

const supabase_PROJECT_URL = 'https://wvdgpzyyabztlyntqwrg.supabase.co'
const supabase_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2ZGdwenl5YWJ6dGx5bnRxd3JnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMDMyMzEsImV4cCI6MjA3ODY3OTIzMX0.eirLxQSoLRdu5zI-lmUKKCvUJb2D3H_Fq248IKZr98Y'

export const supabase = createClient( supabase_PROJECT_URL, supabase_ANON_KEY);