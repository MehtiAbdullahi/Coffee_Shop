import React from "react";

import { IoIosArrowDown } from "react-icons/io";
import { DashboardCard } from "../_data";
import { cn } from "cn";
import { Motions } from "@/components/motions/Motions";

interface StatisticsCard {
  props: DashboardCard;
}

const StatisticsCard = ({ props }: StatisticsCard) => {
  const { title, status, value, Icon, percentage, iconColor } = props;

  return (
    <Motions ease="soft" classMotion="realtive" y={20}>
      <div
        className={cn(
          "border-border relative z-10 flex h-42 cursor-pointer flex-col justify-around gap-6 rounded-lg border bg-white p-4 shadow-md shadow-black/5 transition hover:scale-105 hover:shadow-md",
          status === "profit"
            ? "hover:border-green-400 hover:shadow-green-300/20"
            : "hover:border-red-400 hover:shadow-red-300/20",
        )}
      >
        <div className="flex items-center justify-between">
          <Icon className={iconColor} />
          <h3
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-1 text-sm text-white",
              status === "profit" ? "bg-profit" : "bg-loss",
            )}
          >
            {percentage}%{" "}
            <IoIosArrowDown className={status === "loss" ? "" : "rotate-180"} />
          </h3>
        </div>
        <div className="flex flex-col text-nowrap">
          <span className="text-primary text-3xl font-semibold">{value}</span>
          {title}
        </div>
      </div>
      <div className="border-border absolute right-5 -bottom-4 left-5 z-0 h-7 rounded-lg border bg-white"></div>
    </Motions>
  );
};

export default StatisticsCard;
