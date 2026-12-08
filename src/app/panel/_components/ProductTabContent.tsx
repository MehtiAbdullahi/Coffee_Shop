"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import General from "./product-form/General";
import Thumbnail from "./product-form/Thumbnail";
import Description from "./product-form/Description";
import { ProductsType } from "@/types/products";

const ProductTabContent = ({ product }: { product?: ProductsType }) => {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "General";

  const renderActiveTab = () => {
    switch (activeTab) {
      case "General":
        return <General data={product} />;

      case "Thumbnail":
        return <Thumbnail data={product} />;

      case "Description":
        return <Description data={product} />;

      default:
        return <General data={product} />;
    }
  };

  return <>{renderActiveTab()}</>;
};

export default ProductTabContent;
