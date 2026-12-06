import ProductBox from "@/components/product-box/ProductBox";
import Link from "next/link";
import React from "react";

const AllProduct = () => {
  return (
    <section className="container mx-auto max-w-[1800px] px-2 md:px-8 lg:px-12">
      <h1 className="text-3xl font-bold">All Products</h1>
      <div className="grid xl:grid-cols-4 sm:grid-cols-3 grid-cols-2 my-6">
        <ProductBox edit />
        <ProductBox edit />
        <ProductBox edit />
        <ProductBox edit />
        <ProductBox edit />
        <ProductBox edit />
        <ProductBox edit />
        <ProductBox edit />
      </div>
    </section>
  );
};

export default AllProduct;
