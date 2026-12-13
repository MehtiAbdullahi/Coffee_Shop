import React from "react";
import { getProducts } from "@/services/products/products";
import ProductsPage from "./_components/ProductsPage";

const ShopPage = async () => {
  const products = await getProducts();

  return <ProductsPage products={products} />;
};

export default ShopPage;
