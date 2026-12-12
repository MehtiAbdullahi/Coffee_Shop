import RichTextEditor from "@/components/rich-text-editor/RichTextEditor";
import BtnLoader from "@/components/ui/BtnLoader";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addProduct } from "@/redux/store/productSlice";
import { ProductsType } from "@/types/products";
import React, { useEffect, useState } from "react";

const Description = ({ data }: { data?: ProductsType }) => {
  const product = useAppSelector((state) => state.product.product);
  const dispatch = useAppDispatch();

  const [desc, setDesc] = useState(
    data?.description ?? product.description ?? "",
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setDesc(data?.description ?? product.description ?? "");
  }, [data?.description, product.description]);

  const saveHander = () => {
    setLoading(true);

    dispatch(
      addProduct({
        description: desc,
      }),
    );

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <h2 className="text-2xl font-bold max-md:text-center md:text-3xl lg:text-4xl">
        Add Description
      </h2>
      <div className="border-border my-12 border-t border-b py-12">
        <h3 className="mb-6 text-xl font-semibold md:mb-8 lg:text-3xl">
          Description
        </h3>
        <RichTextEditor
          content={data?.description ?? product?.description ?? ""}
          onChange={(value) => setDesc(value)}
        />
      </div>
      <div
        onClick={saveHander}
        className="flex items-center justify-center py-12 text-center"
      >
        <button className="cursor-pointer rounded-md bg-green-600 px-6 py-2 text-white shadow-md transition hover:scale-105 hover:shadow-green-600/30 active:scale-100">
          {loading ? <BtnLoader size="sm" /> : "Save"}
        </button>
      </div>
    </>
  );
};

export default Description;
