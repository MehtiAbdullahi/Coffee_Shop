"use client";
import {
  MotionHighlight,
  MotionHighlightItem,
} from "@/components/ui/motion-highlight";
import { cn } from "cn";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

interface TabsProps {
  tabsItem: string[];
  defaultTab: string;
}

const Tabs = ({ tabsItem, defaultTab }: TabsProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeTab = searchParams.get("tab") || `${defaultTab}`;

  const handleTabChange = (tab: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("tab", tab);

    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <MotionHighlight
      hover
      highlightClassName="rounded-none border-b-2 border-b-5d87ff"
      className="flex w-full items-center justify-around"
    >
      <ul className="flex w-full flex-wrap justify-around gap-2">
        {tabsItem.map((t) => {
          return (
            <MotionHighlightItem key={t} value={t} asChild>
              <li
                onClick={() => handleTabChange(t)}
                className={cn(
                  "hover:text-5d87ff relative z-10 flex-1 cursor-pointer py-2 text-center font-semibold transition max-md:py-6",
                  activeTab === t && "text-5d87ff border-b-5d87ff border-b-2",
                )}
              >
                {t}
              </li>
            </MotionHighlightItem>
          );
        })}
      </ul>
    </MotionHighlight>
  );
};

export default Tabs;
