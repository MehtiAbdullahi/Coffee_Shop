import React from "react";

// Icons
import { TbEyeOff } from "react-icons/tb";
import Link from "next/link";
import { Motions } from "@/components/motions/Motions";

const LoginPage = () => {
  return (
    <Motions
      x={20}
      ease="snappy"
      duration={1}
      classMotion="flex h-full max-xl:w-full lg:basis-[50%] flex-col items-center justify-center gap-6 2xl:p-10 p-3 max-lg:py-10 text-primary"
    >
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Sign Up</h1>
        <span className="text-md">Welcome to Coffee Shop</span>
      </div>
      <form
        action=""
        className="[&_div_input]:border-border flex w-full flex-col items-center gap-6 [&_div_input]:my-2 [&_div_input]:rounded-md [&_div_input]:border [&_div_input]:p-2 [&_div_input]:outline-none"
      >
        <div className="flex h-full w-[80%] flex-col">
          <label htmlFor="Email">Email address</label>
          <input type="text" id="Email" className="w-full min-w-0" placeholder="example@gmail.com"/>
        </div>
        <div className="flex h-full w-[80%] flex-col">
          <label htmlFor="Username">Username</label>
          <input type="text" id="Username" className="w-full min-w-0" placeholder=""/>
        </div>
        <div className="flex h-full w-[80%] flex-col">
          <div className="flex items-center justify-between">
            <span>Password</span>
            <div className="flex items-center gap-2 cursor-pointer">
              <TbEyeOff />
              <span>Hide</span>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <input type="text" id="Password" className="w-full min-w-0" />
            <div className="flex flex-wrap gap-3 text-sm [&_p]:flex [&_p]:text-nowrap [&_p]:before:content-['•']">
              <p>Use 8 or more characters</p>
              <p>One Uppercase character</p>
              <p>One lowercase character</p>
              <p>One special character</p>
              <p>One number</p>
            </div>
          </div>
        </div>
        <div className="mt-4 flex w-full justify-center gap-4 xl:gap-12">
          <div className="w-1/2 min-w-0">
            <button className="group bg-primary md:hover:shadow-primary/30 relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-md py-4 font-semibold text-white transition-all duration-300 active:scale-[0.98] md:hover:shadow-xl">
              <span className="relative z-10 text-sm md:text-xl">Create</span>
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
