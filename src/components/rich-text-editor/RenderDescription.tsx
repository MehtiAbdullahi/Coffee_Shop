"use client";

import DOMPurify from "dompurify";

interface RenderDescriptionProps {
  content?: string;
}

const RenderDescription = ({ content = "" }: RenderDescriptionProps) => {
  const cleanHTML = DOMPurify.sanitize(content);

  return (
    <div
      className="
        product-description
        [&_p]:my-2
        [&_h1]:my-4 [&_h1]:text-3xl [&_h1]:font-bold
        [&_h2]:my-3 [&_h2]:text-2xl [&_h2]:font-bold
        [&_h3]:my-2 [&_h3]:text-xl [&_h3]:font-semibold
        [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6
        [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6
        [&_blockquote]:my-4 [&_blockquote]:border-l-4
        [&_blockquote]:border-gray-300 [&_blockquote]:pl-4
        [&_blockquote]:italic
        [&_a]:text-blue-600 [&_a]:underline
        [&_hr]:my-4 [&_hr]:border-gray-300
      "
      dangerouslySetInnerHTML={{ __html: cleanHTML }}
    />
  );
};

export default RenderDescription;