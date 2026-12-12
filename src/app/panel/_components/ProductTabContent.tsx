"use client";
import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import General from "./product-form/General";
import Thumbnail from "./product-form/Thumbnail";
import Description from "./product-form/Description";
import { ProductsType } from "@/types/products";
import Preview from "./product-form/Preview";
import { useAppDispatch } from "@/hooks/redux";
import { addProduct } from "@/redux/store/productSlice";

const ProductTabContent = ({ product }: { product?: ProductsType }) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "General";

  useEffect(() => {
    if (product) {
      dispatch(addProduct(product));
    }
  }, [product, dispatch]);

  const renderActiveTab = () => {
    switch (activeTab) {
      case "General":
        return <General data={product} />;

      case "Thumbnail":
        return <Thumbnail data={product} />;

      case "Description":
        return <Description data={product} />;

      case "Preview":
        return <Preview />;

      default:
        return <General data={product} />;
    }
  };

  return <>{renderActiveTab()}</>;
};

export default ProductTabContent;
