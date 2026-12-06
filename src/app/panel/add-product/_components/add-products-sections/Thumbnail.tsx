import React from "react";
import ImageUploader from "../ImageUploader";

const Thumnail = () => {
  return (
    <>
      <h2 className="text-2xl font-bold max-md:text-center md:text-3xl lg:text-4xl">Add Images</h2>
      <div className="[&>div]:border-border lg:my-24 my-12 [&>div]:border-t [&>div]:border-b lg:[&>div]:py-12 [&>div]:py-6">
        <div className="">
          <h3 className="text-xl font-semibold max-md:mb-6 mb-12 lg:text-3xl">Add Product Thumbnail*</h3>
          <ImageUploader />
        </div>
        <div className="">
          <h3 className="text-xl font-semibold max-md:mb-6 mb-12 lg:text-3xl">Add More Product Photos*</h3>
          <ImageUploader />
        </div>
      </div>
    </>
  );
};

export default Thumnail;
