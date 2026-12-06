"use client";

import React, { useState } from "react";

// Icons
import NavLogo from "@/assets/icons/nav-logo.svg";
import Activity from "@/assets/icons/activity.svg";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";
import { LuSquareArrowLeft } from "react-icons/lu";

import { cn } from "cn";
import Link from "next/link";
import { sidebarItems } from "../../_data";
import { Motions } from "@/components/motions/Motions";
import { usePathname } from "next/navigation";

const SideBar = () => {
  const [showSubmenu, setShowSubmenu] = useState<number[]>([]);
  const [showSidebar, setShowSidebar] = useState(false);

  const pathname = usePathname();

  return (
    <>
      <div
        className={cn(
          "bg-bg-primary relative flex basis-[18%] max-lg:invisible max-lg:w-0 max-lg:basis-0 max-lg:shadow-md max-lg:shadow-black/30",
          showSidebar &&
            "max-lg:visible max-lg:fixed max-lg:z-30 max-lg:w-auto max-lg:basis-[18%] lg:invisible lg:w-0 lg:basis-0",
        )}
      >
        <Motions
          x={-20}
          ease="soft"
          classMotion="flex h-screen flex-col gap-4 overflow-y-auto px-6 py-4"
        >
          <div className="flex items-center justify-center lg:gap-2">
            <NavLogo />
            <span className="coffee-logo font-PoetsenOne text-2xl font-normal tracking-wide lg:text-3xl xl:text-4xl">
              Cof<span>fee</span>
            </span>
          </div>
          <div className="flex justify-center">
            <div className="border-primary/30 hover:border-primary/70 flex min-w-0 items-center justify-between gap-2 rounded-lg border bg-white px-2 py-1 transition duration-150">
              <CiSearch size={20} className="text-primary cursor-pointer" />
              <input
                type="text"
                className="h-8 w-full truncate border-none pr-3 text-sm text-gray-500 outline-none"

                placeholder="Search..."
              />
            </div>
          </div>
          <div className="my-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 font-semibold">
              <Activity className="[&_path]:stroke-primary" />
              <Link href="/panel/dashboard">Dashboard</Link>
            </div>
            {sidebarItems.map(({ id, links, title, Icon, href }) =>
              links ? (
                <div className="flex flex-col gap-2" key={id}>
                  <div
                    onClick={() =>
                      setShowSubmenu((prev) =>
                        prev.includes(id)
                          ? prev.filter((item) => item !== id)
                          : [...prev, id],
                      )
                    }
                    className="flex cursor-pointer items-center justify-between rounded-lg p-2 transition hover:bg-black/5 [&_div]:flex [&_div]:items-center [&_div]:gap-2"
                  >
                    <div className="[&_path]:stroke-primary font-semibold">
                      <Icon />
                      {title}
                    </div>
                    {links && <MdKeyboardArrowDown />}
                  </div>
                  <ul
                    className={cn(
                      "[&>li]:hover:bg-primary/20 flex max-h-0 -translate-y-2 flex-col overflow-hidden opacity-0 transition-all duration-250 ease-in-out [&>li]:cursor-pointer [&>li]:rounded-lg [&>li]:px-4 [&>li]:py-2 [&>li]:text-sm [&>li]:font-medium [&>li]:transition",
                      showSubmenu.includes(id) &&
                        "max-h-125 translate-y-0 opacity-100",
                    )}
                  >
                    {links?.map(({ id, text, href }) => {
                      const isActive = pathname.includes(href);

                      return (
                        <li
                          key={id}
                          className={cn(
                            "flex items-center gap-2",
                            isActive && "bg-primary text-white",
                            !href && "line-through bg-transparent text-primary"
                          )}
                        >
                          <span className="mb-0.5">•</span>
                          <Link href={href}>{text}</Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : (
                <Link
                  href={href as string}
                  key={id}
                  className="rounded-lg p-2 transition hover:bg-black/5"
                >
                  <div className="[&_path]:stroke-primary flex items-center gap-2 font-semibold">
                    <Icon />
                    {title}
                  </div>
                </Link>
              ),
            )}
          </div>
          <div className="border-border w-full min-w-0 rounded-md border bg-white p-2 transition-colors hover:bg-gray-50">
            <Link
              href="/panel/profile"
              className="flex w-full min-w-0 items-center gap-3"
            >
              <img
                src="/images/personal/personal.webp"
                alt="Profile"
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-gray-900">
                  Mahdi
                </h3>

                <span className="block truncate text-xs text-gray-500">
                  example@gmail.com
                </span>
              </div>
            </Link>
          </div>
        </Motions>
        <div
          className="bg-border/50 hover:bg-border group relative h-screen w-0.5 cursor-e-resize transition hover:w-1"
          onClick={() => setShowSidebar(!showSidebar)}
        >
          <LuSquareArrowLeft
            className={cn(
              "bg-bg-primary invisible absolute -right-2.5 my-50 cursor-pointer rounded-sm stroke-black/50 transition group-hover:visible hover:scale-105 max-lg:visible max-lg:left-0 max-lg:-ml-12 max-lg:rotate-180",
              showSidebar &&
                "max-lg:right-0 max-lg:mr-20 max-lg:-ml-3 max-lg:rotate-0 lg:visible lg:left-0 lg:-ml-12 lg:-rotate-180",
            )}
            size={25}
          />
        </div>
      </div>
      {showSidebar && (
        <div
          onClick={() => setShowSidebar(false)}
          className="fixed inset-0 z-20 bg-black/30 backdrop-blur-[2px] lg:hidden"
        />
      )}
    </>
  );
};

export default SideBar;
