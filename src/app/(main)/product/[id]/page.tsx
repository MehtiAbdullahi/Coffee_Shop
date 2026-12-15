import React from "react";
import ProductInfo from "../_component/ProductInfo";
import { getProductById } from "@/services/products/products";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const ProductInfoPage = async ({ params }: Props) => {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId)) notFound();

  const product = await getProductById(productId);

  if (!product) notFound();

  return <ProductInfo data={product} />;
};

export default ProductInfoPage;
