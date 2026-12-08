import RichTextEditor from "@/components/rich-text-editor/RichTextEditor";
import { ProductsType } from "@/types/products";
import React from "react";

const Description = ({data}: {data?: ProductsType}) => {
  return (
    <>
      <h2 className="text-2xl font-bold max-md:text-center md:text-3xl lg:text-4xl">Add Description</h2>
      <div className="border-border my-12 border-t border-b py-12">
        <h3 className="text-xl font-semibold mb-6 md:mb-8 lg:text-3xl">Description</h3>
        <RichTextEditor content={data?.description ?? ""}/>
      </div>
    </>
  );
};

export default Description;
