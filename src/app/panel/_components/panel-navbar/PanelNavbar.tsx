import React from "react";

// Icons
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import Breadcrumb from "../breadcrumb/Breadcrumb";
import Link from "next/link";
import { Motions } from "@/components/motions/Motions";

const PanelNavbar = () => {
  return (
    <Motions y={-20}>
      <nav className="border-border mx-3 my-6 border-b-2 pb-4 md:mx-12">
        <div className="flex items-center justify-between gap-4">
          <div className="">
            <Breadcrumb />
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="border-border hover:border-primary/50 flex max-w-70 min-w-0 items-center gap-2 rounded-full border bg-white px-3 py-2 transition max-sm:hidden">
              <input
                type="text"
                className="text-primary w-full min-w-0 border-none outline-none"
                placeholder="Search..."
              />
              <CiSearch size={20} className="text-primary cursor-pointer" />
            </div>
            <div className="relative cursor-pointer">
              <IoIosNotificationsOutline size={25} />
              <span className="absolute top-0.5 right-1 h-2 w-2 rounded-full bg-red-500" />
            </div>
            <div className="cursor-pointer">
              <Link href="#">
                <img
                  src="/images/personal/personal.webp"
                  alt=""
                  className="max-h-10 min-h-10 max-w-10 min-w-10"
                />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </Motions>
  );
};

export default PanelNavbar;
