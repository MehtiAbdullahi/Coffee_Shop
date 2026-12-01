"use client";
import React, { useState } from "react";
import { cn } from "cn";

// Icons
import { LuX } from "react-icons/lu";
import { LuCircleCheck } from "react-icons/lu";
import { LuTriangleAlert } from "react-icons/lu";
import { LuCircleX } from "react-icons/lu";

interface AlertProps {
  state?: "success" | "warning" | "error";
  title: string;
  text: string;
}

const Alert = ({ title, text, state = "success" }: AlertProps) => {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <div
      className={cn(
        "absolute z-50 m-6 -translate-y-100 rounded-md border-2 p-4 shadow-sm transition",
        showAlert && "-translate-y-68",
        state === "success" && "border-green-500 bg-green-50 shadow-green-200",
        state === "warning" &&
          "border-yellow-500 bg-yellow-50 shadow-yellow-200",
        state === "error" && "border-red-500 bg-red-50 shadow-red-200",
      )}
    >
      <LuX
        size={28}
        onClick={() => setShowAlert(!showAlert)}
        className="absolute top-1 right-1 float-right cursor-pointer transition hover:scale-115 hover:-rotate-12 active:scale-100"
      />
      <div className="flex w-full items-center justify-center gap-4">
        {state === "success" ? (
          <LuCircleCheck className="h-7 w-7 basis-[5%] stroke-green-500" />
        ) : state === "error" ? (
          <LuCircleX className="h-7 w-7 basis-[5%] stroke-red-500" />
        ) : (
          <LuTriangleAlert className="h-7 w-7 basis-[5%] stroke-yellow-500" />
        )}
        <div className="basis-[95%]">
          <h3>{title}</h3>
          <p className="text-primary text-sm text-wrap">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default Alert;
