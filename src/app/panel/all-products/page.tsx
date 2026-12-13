import ProductBox from "@/components/product-box/ProductBox";
import { getProducts } from "@/services/products/products";
import React from "react";

const AllProduct = async () => {
  const products = await getProducts();

  return (
    <section className="container mx-auto max-w-[1800px] px-2 md:px-8 lg:px-12">
      <h1 className="text-3xl font-bold">All Products</h1>
      <div className="my-6 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <ProductBox edit {...p} key={p.id} />
        ))}
      </div>
    </section>
  );
};

export default AllProduct;
