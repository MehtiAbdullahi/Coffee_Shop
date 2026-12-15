import React from "react";
import Link from "next/link";
import ProductBox from "@/components/product-box/ProductBox";
import Accordion from "@/components/acordion/Acordion";
import { Motions } from "@/components/motions/Motions";
import { ProductsType } from "@/types/products";
import RenderDescription from "@/components/rich-text-editor/RenderDescription";
import { getProductByCategory } from "@/services/products/products";

const ProductInfo = async ({ data }: { data: ProductsType }) => {
  const {
    id,
    title,
    description,
    thumbnail,
    images,
    price,
    SKU,
    more_information,
    is_available,
    category,
  } = data;

  const relatedProducts = await getProductByCategory(category, id);

  return (
    <section className="container mx-auto my-12 px-6 lg:px-12">
      <div className="flex gap-16 max-lg:flex-col">
        <div className="flex basis-[50%] flex-col gap-6">
          <Motions x={-20} ease="soft" duration={1}>
            <img
              src={thumbnail}
              alt="product"
              className="max-h-170 w-full rounded-2xl object-contain"
            />
          </Motions>

          {images.length > 0 ? (
            <Motions
              y={20}
              duration={1}
              amount={0.9}
              classMotion="flex flex-wrap justify-between"
            >
              {images.map((img) => (
                <img
                  key={img}
                  src={img}
                  className="h-auto w-32 max-[450px]:w-20 sm:w-42 md:w-52 lg:w-32 xl:w-44 2xl:w-52"
                  alt="product"
                />
              ))}
            </Motions>
          ) : (
            <></>
          )}
        </div>
        <div className="flex basis-[50%] flex-col">
          <Motions
            x={20}
            duration={1}
            amount={0.8}
            classMotion="flex flex-col gap-6"
          >
            <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
            <div className="flex gap-3">
              <span className="font-semibold">Price:</span>
              <span>${price}</span>
            </div>
            <div className="flex gap-3">
              <span className="font-semibold">SKU:</span>
              <span>{SKU}</span>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-semibold">Description:</span>
              <p className="leading-8">
                <RenderDescription content={description} />
              </p>
            </div>
          </Motions>
          <Motions y={20} duration={1} amount={0.8}>
            <div className="mt-6 flex flex-wrap gap-4 max-md:justify-center">
              {is_available ? (
                <>
                  <Link
                    href="/blog"
                    className="border-primary/30 bg-primary hover:bg-primary group relative z-10 flex w-44 items-center justify-center gap-2 rounded-md border p-3 font-semibold text-white transition hover:scale-105 hover:text-white active:scale-[0.98]"
                  >
                    <span>Add To Cart</span>
                    <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </Link>
                  <Link
                    href="/blog"
                    className="border-primary text-primary hover:bg-primary group flex w-44 items-center justify-center gap-2 rounded-md border-2 p-3 font-semibold transition hover:scale-105 hover:text-white active:scale-[0.98]"
                  >
                    Buy Now
                  </Link>
                </>
              ) : (
                <button
                  disabled={true}
                  className="border-primary/30 bg-primary hover:bg-primary group relative z-10 flex w-44 items-center justify-center gap-2 rounded-md border p-3 font-semibold text-white transition"
                >
                  <span>Not Avilabe</span>
                  <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </button>
              )}
            </div>
          </Motions>
          <Motions y={20} duration={1} amount={0.5}>
            <Accordion items={more_information} />
          </Motions>
        </div>
      </div>
      <div className="pt-24 text-center">
        <h3 className="mt-16 text-3xl font-bold">Related Product</h3>
        <div className="grid grid-cols-2 px-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:mt-20 lg:grid-cols-3 xl:grid-cols-4">
          {relatedProducts.map((p, i) => (
            <ProductBox key={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductInfo;
