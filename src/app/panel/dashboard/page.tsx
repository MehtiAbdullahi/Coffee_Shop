import React from "react";

// Icons
import { IoIosArrowDown } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { LuSquareArrowLeft } from "react-icons/lu";

import { dashboardCards, PaymentGateways, sales } from "./_data";
import StatisticsCard from "./_components/StatisticsCard";
import { Motions } from "@/components/motions/Motions";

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
        {dashboardCards.map((card) => (
          <StatisticsCard props={card} key={card.id} />
        ))}
      </div>
      <div className="flex flex-col justify-between gap-4 xl:flex-row">
        <Motions ease="soft" x={-20} classMotion="border-border basis-[30%] rounded-lg border bg-white p-5">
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
        </Motions>

        <Motions ease="soft" x={20} classMotion="border-border basis-[67%] rounded-lg border bg-white p-5">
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
        </Motions>
      </div>
    </section>
  );
};

export default page;
