import React from "react";
import ImageUploader from "../ImageUploader";

const Thumnail = () => {
  return (
    <>
      <h2 className="text-4xl font-bold">Add Images</h2>
      <div className="[&>div]:border-border my-24 [&>div]:border-t [&>div]:border-b [&>div]:py-12">
        <div className="">
          <h3 className="text-3xl font-semibold mb-12">Add Product Thumbnail*</h3>
          <ImageUploader />
        </div>
        <div className="">
          <h3 className="text-3xl font-semibold mb-12">Add More Product Photos*</h3>
          <ImageUploader />
        </div>
      </div>
    </>
  );
};

export default Thumnail;
