import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://bwkienolraindxkgvwro.supabase.co';

export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3a2llbm9scmFpbmR4a2d2d3JvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0MzQzMjQsImV4cCI6MjA3NDAxMDMyNH0.4SNSejTfN9fsJNrn5S2zaCvHHM5JBiJM3zTy2YmEZbQ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
