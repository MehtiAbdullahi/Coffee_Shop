import { createClient } from "@/lib/supabase/server";
import type { authLoginProps, authSignUpProps } from "@/types/auth";

export const authLogin = async ({ email, password }: authLoginProps) => {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw new Error(error.message);

  return data;
};

export const authSignup = async ({
  email,
  password,
  username,
}: authSignUpProps) => {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username },
    },
  });

  if (error) throw new Error(error.message);

  return data;
};

export const authLogOut = async () => {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) throw new Error(error.message);
};
