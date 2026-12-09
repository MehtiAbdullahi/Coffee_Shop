"use client";

import { useState } from "react";

// Icons
import MinusCircle from "@/assets/icons/Minus-circle.svg";
import PlusCircle from "@/assets/icons/Plus-circle.svg";
import { MoreInformation } from "@/types/acordion";
import { FaEdit } from "react-icons/fa";
import { LuTrash } from "react-icons/lu";

interface AccordionProps {
  items: MoreInformation[];
  setIndex?: (id: number) => void;
  setId?: (id: number | null) => void;
  mode?: "view" | "edit";
  removeAccordion?: (id: number) => void;
  removeSubAccordion?: (id: number) => void;
}

export default function Accordion({
  items,
  setId,
  setIndex,
  mode,
  removeAccordion,
  removeSubAccordion,
}: AccordionProps) {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
    if (mode === "edit") {
      setId?.(openId === id ? null : id);
    }
  };

  return (
    <div className="border-primary/50 hover:border-primary/10 mt-10 w-full min-w-0 overflow-hidden rounded-xl border transition-all">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div
            key={item.id}
            className={`overflow-hidden ${isOpen && "bg-primary/5 shadow-md"}`}
          >
            <button
              onClick={() => toggleAccordion(item.id)}
              type="button"
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.id}`}
              className="flex w-full items-center justify-between p-5 text-right"
            >
              <span className="text-left font-semibold text-gray-800">
                {item.title}
              </span>

              <span className="flex cursor-pointer items-center justify-center gap-2 rounded-full transition-all duration-300">
                {mode === "edit" && (
                  <LuTrash
                    size={22}
                    onClick={() => removeAccordion?.(item.id)}
                    className="cursor-pointer text-red-500 transition hover:scale-110 hover:rotate-5 active:scale-100"
                  />
                )}
                {openId === item.id ? <MinusCircle /> : <PlusCircle />}
              </span>
            </button>

            <div
              id={`accordion-content-${item.id}`}
              aria-hidden={!isOpen}
              className={`border-border grid border-t transition-all duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="flex flex-col overflow-hidden">
                {item.content.map((i, index) => (
                  <div
                    key={i.title}
                    className="mx-6 my-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 max-md:flex-col max-md:items-start">
                      <span className="text-primary text-md font-bold text-nowrap md:text-xl">
                        {i.title}
                      </span>
                      <p className="text-primary text-[13px] leading-7 font-medium text-shadow-md md:text-sm">
                        {i.text}
                      </p>
                    </div>
                    {mode === "edit" && (
                      <div className="flex flex-row-reverse items-center gap-3">
                        <span className="cursor-pointer transition hover:scale-110 active:scale-100">
                          <FaEdit
                            onClick={() => setIndex?.(index)}
                            className="transition hover:text-yellow-500"
                            size={21}
                          />
                        </span>
                        <LuTrash
                          size={22}
                          onClick={() => removeSubAccordion?.(index)}
                          className="cursor-pointer text-red-500 transition hover:scale-110 hover:rotate-5 active:scale-100"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
