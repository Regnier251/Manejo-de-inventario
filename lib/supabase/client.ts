import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Supabase URL:', supabaseUrl);
  console.error('❌ Supabase Anon Key:', supabaseKey);
  throw new Error(
    '❌ Supabase URL and Anon Key are required. Make sure your `.env` file includes:\n\n' +
      'NEXT_PUBLIC_SUPABASE_URL=your-url\n' +
      'NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key\n\n' +
      'And restart the dev server after saving changes.',
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
