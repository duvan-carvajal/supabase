import { createClient } from '@supabase/supabase-js';
const supabaseUrl = 'https://reciduhsavefcnbniksb.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJlY2lkdWhzYXZlZmNuYm5pa3NiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NDYwNjksImV4cCI6MjA3ODAyMjA2OX0.JahxfT8hgZ5YTLamO6g6LR-9cnUDf1yr0YPuhFWDyOU';
export const supabase = createClient(supabaseUrl, supabaseKey);