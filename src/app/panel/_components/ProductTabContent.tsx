"use client";
import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import General from "./product-form/General";
import Thumbnail from "./product-form/Thumbnail";
import Description from "./product-form/Description";
import { ProductsType } from "@/types/products";
import Preview from "./product-form/Preview";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addProduct, resetProduct } from "@/redux/store/productSlice";

export type modeType = "edit" | "create";

const ProductTabContent = ({ product }: { product?: ProductsType }) => {
  const dispatch = useAppDispatch();
  const { id } = useAppSelector((state) => state.product.product);
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "General";
  const isReady = product ? product.id === id : !id;

  useEffect(() => {
    if (isReady) return;

    dispatch(resetProduct());
    if (product) {
      dispatch(addProduct(product));
    }
  }, [isReady, product, dispatch]);

  const isEdit = Boolean(product);

  useEffect(() => {
    if (!isEdit) return;

    return () => {
      dispatch(resetProduct());
    };
  }, [isEdit, dispatch]);

  if (!isReady) return null;

  const renderActiveTab = () => {
    switch (activeTab) {
      case "General":
        return <General />;

      case "Thumbnail":
        return <Thumbnail />;

      case "Description":
        return <Description />;

      case "Preview":
        return <Preview mode={product ? "edit" : "create"} />;

      default:
        return <General />;
    }
  };

  return <>{renderActiveTab()}</>;
};

export default ProductTabContent;
