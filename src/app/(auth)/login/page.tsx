"use client";
import React, { useActionState, useState } from "react";

// Icons
import { TbEyeOff } from "react-icons/tb";
import { TbEye } from "react-icons/tb";

import Link from "next/link";
import { Motions } from "@/components/motions/Motions";
import { loginAction, authStateType } from "@/actions/auth";
import BtnLoader from "@/components/ui/BtnLoader";

const initialState: authStateType = {
  error: null,
  values: { email: "", password: "" },
};

const LoginPage = () => {
  const [showPass, setShowPass] = useState(false);

  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <Motions
      x={20}
      ease="snappy"
      duration={1}
      classMotion="flex h-full max-xl:w-full lg:basis-[50%] flex-col items-center justify-center gap-6 2xl:p-12 p-3 max-lg:py-12 text-primary"
    >
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Log in</h1>
        <span className="text-md">To access your account</span>
      </div>
      <form
        action={formAction}
        className="[&_div_input]:border-border [&_div_input]:focus:border-primary flex w-full flex-col items-center gap-6 xl:gap-10 [&_div_input]:my-2 [&_div_input]:rounded-md [&_div_input]:border [&_div_input]:p-2 [&_div_input]:outline-none"
      >
        <div className="flex h-full w-[80%] flex-col">
          <label htmlFor="Email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            className="w-full min-w-0"
            placeholder="example@gmail.com"
            autoComplete="email"
            required
            defaultValue={state.values?.email}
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
              type={showPass ? "text" : "password"}
              name="password"
              id="password"
              autoComplete="current-password"
              required
              className="w-full min-w-0"
              defaultValue={state.values?.password}
            />
            <div className="mb-4 w-full text-left text-sm text-red-400">
              <p>{state.error}</p>
            </div>
            <Link href="#" className="text-sm">
              I forget my password
            </Link>
          </div>
        </div>
        <div className="flex w-full justify-center gap-4 xl:gap-12">
          <div className="flex w-1/2 min-w-0 flex-col gap-4 md:mt-10">
            <button
              type="submit"
              disabled={isPending}
              className="group bg-primary md:hover:shadow-primary/30 relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-md py-4 font-semibold text-white transition-all duration-300 active:scale-[0.98] md:hover:shadow-xl"
            >
              {isPending ? (
                <BtnLoader />
              ) : (
                <span className="relative z-10 text-sm md:text-xl">Login</span>
              )}
              {/* Hover shine effect */}
              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
            <p className="mt-4 text-center text-sm lg:text-base">
              {`Don't have account?`}
              <Link href="/sign-up" className="ml-1 underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </form>
    </Motions>
  );
};

export default LoginPage;
