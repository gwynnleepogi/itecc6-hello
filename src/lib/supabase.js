import { createClient } from '@supabase/supabase-js'
 const supabaseUrl = 'https://lrjhkuoxozgbulyfpnyi.supabase.co'
 const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxyamhrdW94b3pnYnVseWZwbnlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyNDYwNTksImV4cCI6MjA5MTgyMjA1OX0.BfaLjNem3HRlHXHtOwIbVTpqMDfdDiKgXRrtn44AoIg'
 export const supabase = createClient(supabaseUrl, supabaseKey)