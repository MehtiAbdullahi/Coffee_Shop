import RichTextEditor from "@/components/rich-text-editor/RichTextEditor";
import React from "react";

const Description = () => {
  return (
    <>
      <h2 className="text-4xl font-bold">Add Description</h2>
      <div className="border-border my-12 border-t border-b py-12">
        <h3 className="text-3xl font-semibold mb-8">Description</h3>
        <RichTextEditor />
      </div>
    </>
  );
};

export default Description;
