import React from "react";

// Icons
import { IoIosArrowDown } from "react-icons/io";
import Cart from "@/assets/icons/cart.svg";
import Svg1 from "@/assets/icons/SVG-1.svg";
import Svg2 from "@/assets/icons/SVG-2.svg";
import Svg3 from "@/assets/icons/SVG-3.svg";
import { CiSearch } from "react-icons/ci";
import { LuSquareArrowLeft } from "react-icons/lu";

import { PaymentGateways, sales } from "./_data";

const page = () => {
  return (
    <section className="container mx-auto max-w-[1800px] px-2 md:px-8 lg:px-12">
      <div className="mb-12 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Overview</h2>
        <div className="flex items-center gap-2">
          Today <IoIosArrowDown />
        </div>
      </div>
      <div className="my-12 flex flex-wrap items-center justify-between gap-6 [&>div]:flex [&>div]:flex-1 [&>div]:flex-col [&>div]:gap-6">
        <div className="relative">
          <div className="border-border relative z-10 flex h-42 cursor-pointer flex-col justify-around gap-6 rounded-lg border bg-white p-4 shadow-md shadow-black/5 transition hover:scale-105 hover:border-green-400 hover:shadow-md hover:shadow-green-300/20">
            <div className="flex items-center justify-between">
              <Cart className="[&_path]:stroke-blue-600" />
              <h3 className="bg-profit flex items-center gap-1 rounded-full px-2 py-1 text-sm text-white">
                33% <IoIosArrowDown className="rotate-180" />
              </h3>
            </div>
            <div className="flex flex-col text-nowrap">
              <span className="text-primary text-3xl font-semibold">4.710</span>
              Completed orders
            </div>
          </div>
          <div className="border-border absolute right-5 -bottom-4 left-5 z-0 h-7 rounded-lg border bg-white"></div>
        </div>
        <div className="relative">
          <div className="border-border hover:border-loss hover:shadow-loss/20 relative z-10 flex h-42 cursor-pointer flex-col justify-around gap-6 rounded-lg border bg-white p-4 shadow-md shadow-black/5 transition hover:scale-105 hover:shadow-md">
            <div className="flex items-center justify-between">
              <Svg1 />
              <span className="bg-loss flex items-center gap-1 rounded-full px-2 py-1 text-sm text-white">
                2% <IoIosArrowDown className="rotate" />
              </span>
            </div>
            <div className="flex flex-col text-nowrap">
              <span className="text-primary text-3xl font-semibold">3</span>
              Pending Orders
            </div>
          </div>
          <div className="border-border absolute right-5 -bottom-4 left-5 z-0 h-7 rounded-lg border bg-white"></div>
        </div>
        <div className="relative">
          <div className="border-border relative z-10 flex h-42 cursor-pointer flex-col justify-around gap-6 rounded-lg border bg-white p-4 shadow-md shadow-black/5 transition hover:scale-105 hover:border-green-400 hover:shadow-md hover:shadow-green-300/20">
            <div className="flex items-center justify-between">
              <Svg2 />
              <span className="bg-profit flex items-center gap-1 rounded-full px-2 py-1 text-sm text-white">
                12% <IoIosArrowDown className="rotate-180" />
              </span>
            </div>
            <div className="flex flex-col text-nowrap">
              <span className="text-primary text-3xl font-semibold">256</span>
              Total Products
            </div>
          </div>
          <div className="border-border absolute right-5 -bottom-4 left-5 z-0 h-7 rounded-lg border bg-white"></div>
        </div>
        <div className="relative">
          <div className="border-border relative z-10 flex h-42 cursor-pointer flex-col justify-around gap-6 rounded-lg border bg-white p-4 shadow-md shadow-black/5 transition hover:scale-105 hover:border-green-400 hover:shadow-md hover:shadow-green-300/20">
            <div className="flex items-center justify-between">
              <Svg3 />
              <span className="bg-profit flex items-center gap-1 rounded-full px-2 py-1 text-sm text-white">
                22% <IoIosArrowDown className="rotate-180" />
              </span>
            </div>
            <div className="flex flex-col text-nowrap">
              <span className="text-primary text-3xl font-semibold">152$</span>
              Sales
            </div>
          </div>
          <div className="border-border absolute right-5 -bottom-4 left-5 z-0 h-7 rounded-lg border bg-white"></div>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-4 xl:flex-row">
        <div className="border-border basis-[30%] rounded-lg border bg-white p-5">
          <div className="">
            <h3 className="text-primary text-xl font-semibold">
              Payment Gateways
            </h3>
            <span className="text-sm text-black/40">Platform for Income</span>
          </div>
          <div className="my-12 flex flex-col gap-8">
            {PaymentGateways.map(({ id, title, text, price, Icon, color }) => {
              return (
                <div
                  className="flex flex-wrap items-center justify-between gap-4"
                  key={id}
                >
                  <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
                    <div
                      className={`flex justify-center rounded-md p-3 ${color}`}
                    >
                      <Icon />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h4 className="truncate text-xl font-semibold">
                        {title}
                      </h4>

                      <span className="truncate text-sm text-black/50">
                        {text}
                      </span>
                    </div>
                  </div>
                  <span className="text-right font-semibold">{price}</span>
                </div>
              );
            })}
          </div>
          <div className="">
            <button className="border-5d87ff/50 hover:bg-5d87ff text-5d87ff my-4 w-full cursor-pointer rounded-md border-2 py-2 transition hover:text-white">
              View all transactions
            </button>
          </div>
        </div>
        <div className="border-border basis-[67%] rounded-lg border bg-white p-5">
          <div className="flex flex-wrap items-center justify-center gap-2 max-md:gap-8 md:justify-between">
            <div className="">
              <h3 className="text-primary text-xl font-semibold">
                Sales records
              </h3>
              <span className="text-sm text-black/40">
                Avg. 57 orders per day
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="font-medium text-nowrap">Show All</span>
                <IoIosArrowDown />
              </div>
              <div className="border-primary/30 hover:border-primary/70 flex min-w-0 items-center justify-between gap-2 rounded-lg border bg-white px-2 py-1 transition duration-150">
                <CiSearch size={20} className="text-primary cursor-pointer" />
                <input
                  type="text"
                  className="h-8 w-full truncate border-none pr-3 text-sm text-gray-500 outline-none"

                  placeholder="Search..."
                />
              </div>
            </div>
          </div>
          <div className="mt-8 w-full overflow-x-auto">
            <div className="min-w-178.75">
              {/* Table Header */}
              <ul className="grid w-full grid-cols-[70px_1.5fr_1.5fr_100px_1fr_150px] gap-2 rounded-lg p-4 text-center font-semibold xl:gap-4 [&>li]:text-black/30">
                <li>Order ID</li>
                <li>Product</li>
                <li>Customer</li>
                <li>Total</li>
                <li>Created</li>
                <li>Status</li>
              </ul>
              {/* Table Body */}
              <div className="[&>ul]:border-border w-full [&>ul]:grid [&>ul]:w-full [&>ul]:grid-cols-[70px_1.5fr_1.5fr_100px_1fr_150px] [&>ul]:gap-2 [&>ul]:border-t [&>ul]:px-2 [&>ul]:py-6 [&>ul]:text-center [&>ul]:font-semibold md:[&>ul]:p-4 xl:[&>ul]:gap-4">
                {sales.map(
                  ({
                    id,
                    product_name,
                    customer_name,
                    total,
                    created_at,
                    status,
                  }) => (
                    <ul
                      className="[&>li]:min-w-0 [&>li]:truncate [&>li]:text-sm [&>li]:font-medium"
                      key={id}
                    >
                      <li>{id}</li>
                      <li>{product_name}</li>
                      <li>{customer_name}</li>
                      <li>${total}</li>
                      <li>{created_at}</li>
                      <li className="flex items-center justify-center gap-2">
                        <span className={`sales-status__${status}`}>
                          {status}
                        </span>
                        <LuSquareArrowLeft
                          className="rotate-180 cursor-pointer stroke-black/50 transition hover:scale-105 max-md:hidden"
                          size={25}
                        />
                      </li>
                    </ul>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
