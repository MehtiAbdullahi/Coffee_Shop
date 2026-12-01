"use client";
import React, { useActionState, useState } from "react";

// Icons
import { TbEyeOff } from "react-icons/tb";
import { TbEye } from "react-icons/tb";

import Link from "next/link";
import { Motions } from "@/components/motions/Motions";
import BtnLoader from "@/components/ui/BtnLoader";
import { authStateType, signUpAction } from "@/actions/auth";
import { validatePassword } from "@/schemas/auth.schemas";
import Alert from "@/components/alert/Alert";

const initialState: authStateType = {
  error: null,
  values: {
    email: "",
    password: "",
    username: "",
  },
};

const rules = [
  {
    key: "minLength",
    label: "Use 8 or more characters",
  },
  {
    key: "lowercase",
    label: "One lowercase character",
  },
  {
    key: "uppercase",
    label: "One uppercase character",
  },
  {
    key: "number",
    label: "One number",
  },
  {
    key: "special",
    label: "One special character",
  },
];

const LoginPage = () => {
  const [showPass, setShowPass] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRules = validatePassword(password);

  const [state, formAction, isPending] = useActionState(
    signUpAction,
    initialState,
  );

  return (
    <Motions
      x={20}
      ease="snappy"
      duration={1}
      classMotion="flex h-full max-xl:w-full lg:basis-[50%] flex-col items-center justify-center gap-6 2xl:p-10 p-3 max-lg:py-10 text-primary"
    >
      {state.error === "success signup" && (
        <Alert
          title="Email Confirmation"
          text="A confirmation message has been sent to your email. Please Login
            after confirming."
        />
      )}
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Sign Up</h1>
        <span className="text-md">Welcome to Coffee Shop</span>
      </div>
      <form
        action={formAction}
        className="[&_div_input]:border-border [&_div_input]:bg-bg-primary [&_div_input]:focus:border-primary flex w-full flex-col items-center gap-6 [&_div_input]:my-2 [&_div_input]:rounded-md [&_div_input]:border [&_div_input]:p-2 [&_div_input]:outline-none"
      >
        <div className="flex h-full w-[80%] flex-col">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            required
            name="email"
            className="w-full min-w-0"
            placeholder="example@gmail.com"
            defaultValue={state.values?.email}
          />
        </div>
        <div className="flex h-full w-[80%] flex-col">
          <label htmlFor="Username">Username</label>
          <input
            type="text"
            required
            name="username"
            id="Username"
            className="w-full min-w-0"
            defaultValue={state.values?.username}
          />
        </div>
        <div className="flex h-full w-[80%] flex-col">
          <div className="flex items-center justify-between">
            <span>Password</span>
            <button
              className="flex cursor-pointer items-center gap-2"
              type="button"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? (
                <>
                  <TbEye /> <span>Hide</span>
                </>
              ) : (
                <>
                  <TbEyeOff /> <span>Show</span>
                </>
              )}
            </button>
          </div>
          <div className="flex flex-col items-center">
            <input
              type="text"
              id="Password"
              required
              onChange={(e) => setPassword(e.target.value)}
              name="password"
              className="peer relative z-10 w-full min-w-0"
              value={password}
            />
            <div className="invisible relative z-0 flex -translate-y-13 flex-wrap gap-3 text-sm transition-all peer-focus:visible peer-focus:translate-y-0 [&_p]:flex [&_p]:text-nowrap">
              {rules.map((rule) => (
                <p
                  key={rule.key}
                  className={
                    passwordRules[rule.key as keyof typeof passwordRules]
                      ? "text-green-500"
                      : "text-red-400"
                  }
                >
                  {passwordRules[rule.key as keyof typeof passwordRules]
                    ? "✓"
                    : "○"}{" "}
                  {rule.label}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex w-full justify-center gap-4 xl:gap-12">
          <div className="w-1/2 min-w-0">
            <button
              type="submit"
              disabled={isPending}
              className="group bg-primary md:hover:shadow-primary/30 relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-md py-4 font-semibold text-white transition-all duration-300 active:scale-[0.98] md:hover:shadow-xl"
            >
              {isPending ? (
                <BtnLoader />
              ) : (
                <span className="relative z-10 text-sm md:text-xl">Create</span>
              )}
              {/* Hover shine effect */}
              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
            <p className="mt-4 text-center text-sm lg:text-base">
              {`Already have an ccount?`}
              <Link href="/login" className="ml-1 underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </form>
    </Motions>
  );
};

export default LoginPage;
