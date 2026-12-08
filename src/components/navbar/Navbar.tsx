"use client";
import Link from "next/link";
// icons
import CartNav from "@/assets/icons/cart.svg";
import NavLogo from "@/assets/icons/nav-logo.svg";
import SearchIcon from "@/assets/icons/search.svg";
import { LuMenu } from "react-icons/lu";
import { LuX } from "react-icons/lu";
import { LuLogIn } from "react-icons/lu";

import { useEffect, useState } from "react";
import { cn } from "cn";
import {
  MotionHighlight,
  MotionHighlightItem,
} from "@/components/ui/motion-highlight";
import { usePathname } from "next/navigation";
import { Motions } from "@/components/motions/Motions";
import { useAppSelector } from "@/hooks/redux";
import LogoutBtn from "@/app/(auth)/_components/LogoutBtn";
import { TbLayoutDashboard, TbMenu2 } from "react-icons/tb";

interface navLinksTypes {
  title: string;
  href: string;
}

const navLinks: navLinksTypes[] = [
  { title: "Home", href: "/#home" },
  { title: "Shop", href: "/#shop" },
  { title: "Blog", href: "/#blog" },
  { title: "About", href: "/about-us" },
  { title: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [showMbMenu, setShowMbMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");

  const sessionStatus = useAppSelector((state) => state.auth.status);

  const pathName = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll(); // بررسی وضعیت اسکرول هنگام لود صفحه

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateHash = () => {
      setHash(window.location.hash);
    };

    updateHash();

    window.addEventListener("hashchange", updateHash);

    return () => {
      window.removeEventListener("hashchange", updateHash);
    };
  }, []);
  
  return (
    <>
      <nav className="relative z-20 container mx-auto h-25 px-3 max-lg:px-0 max-md:px-4">
        <Motions
          y={-20}
          ease="soft"
          duration={1}
          classMotion={cn(
            "mt-5 flex items-center justify-between py-2 lg:px-6 [&>div]:flex [&>div]:items-center",
            scrolled &&
              "fixed right-0 left-0 z-20 mx-6 px-4 rounded-full shadow-sm shadow-black/10 backdrop-blur-sm xl:mx-48",
          )}
        >
          <div className="flex items-center lg:gap-2">
            <NavLogo />
            <span className="coffee-logo font-PoetsenOne text-2xl font-normal tracking-wide lg:text-3xl xl:text-4xl">
              Cof<span>fee</span>
            </span>
          </div>
          <div
            className={cn(
              "absolute inset-x-0 top-0 z-30 flex items-center justify-center py-3 transition-all duration-300 max-lg:mx-4",

              "bg-white shadow-md shadow-black/5",

              "md:relative md:w-full md:max-w-1/2 md:translate-y-0 md:bg-transparent md:shadow-none lg:p-5",

              !showMbMenu && "-translate-y-full max-md:-top-10",

              scrolled &&
                "fixed inset-x-0 z-30 mx-auto w-[95%] rounded-2xl bg-white shadow-md shadow-black/10 backdrop-blur-3xl",
            )}
          >
            <MotionHighlight
              hover
              highlightClassName="rounded-none md:bg-transparent bg-primary md:border-b-2 border-primary"
              className="flex w-full items-center justify-around"
            >
              <ul className="w-full justify-around md:flex">
                <div className="flex w-full cursor-pointer flex-row-reverse justify-between gap-4 px-5 pt-5 pb-10 max-[400px]:flex-col-reverse md:hidden">
                  {!sessionStatus ? (
                    <>
                      <Link
                        href="/sign-up"
                        className="group md:border-primary justify-center max-md:bg-primary max-md:text-white max-md:p-2 text-primary relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl font-semibold transition-all duration-300 md:border-2 md:px-6 md:py-3 md:hover:scale-105 md:active:scale-100"
                      >
                        <span className="relative z-10">
                          Sign Up
                        </span>
                        <LuLogIn className="relative z-10 h-5 w-5 transition-transform duration-300 md:group-hover:translate-x-1" />
                        {/* Hover shine effect */}
                        <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      </Link>
                    </>
                  ) : (
                    <div className="flex flex-wrap gap-2 max-sm:justify-end">
                      <Link
                        href="/panel"
                        className="bg-primary flex items-center gap-2 rounded-md px-3 py-2 text-sm text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
                      >
                        Dashboard
                        <TbLayoutDashboard size={18} />
                      </Link>
                      <LogoutBtn />
                    </div>
                  )}
                  <LuX size={28} onClick={() => setShowMbMenu(!showMbMenu)} />
                </div>

                {navLinks.map(({ href, title }) => {
                  const isActive =
                    hash === href.replace("/", "") ||
                    pathName === href.replace("#", "") ||
                    href === hash;

                  return (
                    <MotionHighlightItem key={href} value={href} asChild>
                      <Link
                        scroll={true}
                        className="flex-1 cursor-pointer"
                        href={href}
                        onClick={() => {
                          setHash(href);
                          setShowMbMenu(false); // به‌جای toggle
                        }}
                      >
                        <li
                          className={cn(
                            "md:text-primary relative z-10 py-2 text-center font-semibold transition duration-200 max-md:py-6 max-md:hover:text-white",
                            scrolled && "md:text-black!",
                            isActive && scrolled
                              ? "max-md:bg-primary max-md:text-white md:border-b-2 md:border-b-black"
                              : isActive &&
                                  "max-md:bg-primary md:border-b-primary max-md:text-white md:border-b-2",
                          )}
                        >
                          {title}
                        </li>
                      </Link>
                    </MotionHighlightItem>
                  );
                })}
              </ul>
            </MotionHighlight>
          </div>
          <div className="flex items-center gap-3 lg:gap-5">
            {sessionStatus ? (
              <>
                <div
                  className={cn(
                    "border-primary/10 hover:border-primary hidden w-full max-w-96 min-w-0 items-center justify-between rounded-3xl border px-3.5 py-1 transition duration-150 md:flex",
                    scrolled && "bg-white",
                  )}
                >
                  <input
                    type="text"
                    className="text-primary h-8 w-full truncate border-none text-sm outline-none"

                    placeholder="Search coffee..."
                  />
                  <SearchIcon />
                </div>
                <div
                  className={cn(
                    "border-primary/0 hover:border-primary relative z-0 flex cursor-pointer items-center justify-center rounded-full border p-2 transition duration-150",
                    scrolled && "bg-white p-1",
                  )}
                >
                  <Link href="/cart" className="">
                    <CartNav />
                    <span className="bg-cart-count absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full pl-px text-xs text-white">
                      0
                    </span>
                  </Link>
                </div>
                <div className="group relative max-md:hidden">
                  {/* Main Menu Icon */}
                  <button
                    type="button"
                    className={cn(
                      "border-primary/0 hover:border-primary flex cursor-pointer items-center justify-center rounded-md border p-2 text-white transition-all hover:scale-105",
                      scrolled && "bg-white",
                    )}
                  >
                    <TbMenu2 size={22} className="text-primary" />
                  </button>

                  {/* Dropdown Menu */}
                  <div className="invisible absolute top-full right-0 z-50 flex min-w-36 translate-y-2 gap-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {/* Dashboard */}
                    <Link
                      href="/panel"
                      className="bg-primary group hover:shadow-primary/50 relative flex w-full cursor-pointer items-center gap-2 rounded-md p-2 text-sm text-nowrap text-white transition-all hover:scale-105 hover:shadow-md active:scale-100"
                    >
                      Dashboard
                      <TbLayoutDashboard size={18} />
                    </Link>

                    {/* Logout */}
                    <div className="[&_button]:w-full [&_button]:justify-start [&_button]:gap-2 [&_button]:px-3">
                      <LogoutBtn />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/sign-up"
                  className="group md:border-primary max-[370px]:hidden max-md:bg-primary max-md:text-white max-md:p-2 text-primary relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl font-semibold transition-all duration-300 md:border-2 md:px-6 md:py-3 md:hover:scale-105 md:active:scale-100"
                >
                  <span className="relative z-10 text-center">Sign Up</span>
                  <LuLogIn className="relative z-10 h-5 w-5 transition-transform duration-300 md:group-hover:translate-x-1" />
                  {/* Hover shine effect */}
                  <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </Link>
              </>
            )}

            <div
              className={cn(
                "cursor-pointer md:hidden",
                scrolled && "rounded-full bg-white p-1",
              )}
              onClick={() => setShowMbMenu(!showMbMenu)}
            >
              <LuMenu size="26px" />
            </div>
          </div>
        </Motions>
      </nav>
      {showMbMenu && (
        <div
          className="fixed inset-0 z-10 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setShowMbMenu(!showMbMenu)}
        />
      )}
    </>
  );
};

export default Navbar;
