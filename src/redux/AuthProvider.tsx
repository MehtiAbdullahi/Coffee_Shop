"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useDispatch } from "react-redux";
import { userSession } from "@/redux/store/authSlice";

interface Props {
  initialUser: boolean;
}

export default function AuthProvider({
  children,
  initialUser,
}: Props & { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(userSession(initialUser));

    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      dispatch(userSession(session?.user ?? null));
    });

    return () => subscription.unsubscribe();
  }, [dispatch, initialUser]);

  return children;
}
