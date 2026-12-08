import React from "react";
import ImageUploader from "../../add-product/_components/ImageUploader";
import { ProductsType } from "@/types/products";

const Thumnail = ({ data }: { data?: ProductsType }) => {
  return (
    <>
      <h2 className="text-2xl font-bold max-md:text-center md:text-3xl lg:text-4xl">
        Add Images
      </h2>
      <div className="[&>div]:border-border my-12 lg:my-24 [&>div]:border-t [&>div]:border-b [&>div]:py-6 lg:[&>div]:py-12">
        <div className="">
          <h3 className="mb-12 text-xl font-semibold max-md:mb-6 lg:text-3xl">
            Add Product Thumbnail*
          </h3>
          <div className="flex items-center justify-center gap-4 max-md:flex-col-reverse">
            <div className={data && "md:min-w-96"}>
              <ImageUploader />
            </div>
            {data && (
              <div className="basis-[30%]">
                <img
                  src={data?.thumbnail}
                  alt="product-thumbnail"
                  className="border-border ml-16 h-full max-w-100 min-w-0 border transition hover:scale-105"
                />
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col">
          <div className="md:min-w-96">
            <h3 className="mb-12 text-xl font-semibold max-md:mb-6 lg:text-3xl">
              Add More Product Photos*
            </h3>
            <ImageUploader />
          </div>
          {data &&
            (data.images.length !== 0 ? (
              <div className="mt-16 flex flex-wrap justify-center gap-4">
                {data?.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className="border-border h-auto w-48 border transition hover:scale-105"
                    alt="product-images "
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-red-500">
                *This product has no other photos.
              </p>
            ))}
        </div>
      </div>
    </>
  );
};

export default Thumnail;
