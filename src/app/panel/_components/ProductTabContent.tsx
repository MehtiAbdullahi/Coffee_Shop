"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import General from "../add-product/_components/add-products-sections/General";
import Thumbnail from "../add-product/_components/add-products-sections/Thumbnail";
import Description from "../add-product/_components/add-products-sections/Description";

const ProductTabContent = () => {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "General";

  const renderActiveTab = () => {
    switch (activeTab) {
      case "General":
        return <General />;

      case "Thumbnail":
        return <Thumbnail />;

      case "Description":
        return <Description />;

      default:
        return <General />;
    }
  };

  return <>{renderActiveTab()}</>;
};

export default ProductTabContent;
