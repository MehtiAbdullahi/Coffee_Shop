"use client";
import { usePathname } from "next/navigation";
import React from "react";

const Breadcrumb = () => {
  const pathname = usePathname();

  const paths = pathname.split("/").filter(Boolean);

  console.log(paths);

  return (
    <span className="text-primary">
      {paths.map((p, i) => (
        <React.Fragment key={i}>
          {i > 0 && " > "}

          <span className="font-medium capitalize">
            {p.replaceAll("-", " ")}
          </span>
        </React.Fragment>
      ))}
    </span>
  );
};

export default Breadcrumb;
