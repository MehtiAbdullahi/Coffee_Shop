import React from "react";

// Icons
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import Breadcrumb from "../breadcrumb/Breadcrumb";
import Link from "next/link";

const PanelNavbar = () => {
  return (
    <nav className="border-border md:mx-12 mx-3 my-6 border-b-2 pb-4">
      <div className="flex items-center justify-between gap-4">
        <div className="">
          <Breadcrumb />
        </div>
        <div className="flex items-center md:gap-4 gap-2">
          <div className="border-border hover:border-primary/50 flex max-w-70 min-w-0 max-sm:hidden items-center gap-2 rounded-full border bg-white px-3 py-2 transition">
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
  );
};

export default PanelNavbar;
