"use server";

import { loginSchema, signUpSchema } from "@/schemas/auth.schemas";
import { authLogin, authLogOut, authSignup } from "@/services/auth";
import { redirect } from "next/navigation";

export interface valuesType {
  email?: string;
  username?: string;
  password?: string;
}

export interface authStateType {
  error: string | null;
  values?: valuesType;
}

export const loginAction = async (
  prevState: authStateType,
  formData: FormData,
): Promise<authStateType> => {
  const result = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      error: result.error.issues[0].message,
    };
  }

  const { email, password } = result.data;

  try {
    await authLogin({ email, password });
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Somthing went error!",
      values: {
        email: result.data.email,
        password: result.data.password,
      },
    };
  }

  redirect("/");
};

export const logoutAction = async (
  prevState: authStateType,
  formData: FormData,
): Promise<authStateType> => {
  try {
    await authLogOut();
  } catch (error) {
    console.error("Logout error: ", error);
    return {
      error: "Something went wrong. Please try again.",
      values: {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      },
    };
  }

  redirect("/login");
};

export const signUpAction = async (
  prevState: authStateType,
  formData: FormData,
): Promise<authStateType> => {
  const result = signUpSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    username: formData.get("username"),
  });

  if (!result.success) {
    return {
      error: result.error.issues[0]?.message ?? "Invalid information.",
      values: {
        email: String(formData.get("email") ?? ""),
        username: String(formData.get("username") ?? ""),
        password: String(formData.get("password") ?? ""),
      },
    };
  }

  const data = result.data;

  try {
    await authSignup(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";

    if (
      message.toLowerCase().includes("duplicate key") ||
      message.toLowerCase().includes("unique constraint")
    ) {
      return {
        error: "This username is already taken.",
        values: {
          email: result.data.email,
          password: result.data.password,
          username: result.data.username,
        },
      };
    }
    return {
      error: "Something went wrong. Please try again.",
      values: {
        email: result.data.email,
        password: result.data.password,
        username: result.data.username,
      },
    };
  }

  return {
    error: "success signup"
  }
};
