import { createClient } from "@/lib/supabase/server";
import { cache } from "react";

export const getSession = cache(async (): Promise<boolean> => {
  const supabase = await createClient();

  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) throw new Error(error.message);

  return session !== null;
});