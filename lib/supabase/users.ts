import { supabase } from '@/lib/supabase/client';

export interface InsertUserPayload {
  idauth: string;
  registration_date: string;
  type_user: string;
}

export async function insertUser(payload: InsertUserPayload) {
  const { data, error } = await supabase
    .from('Users')
    .insert(payload)
    .select()
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
