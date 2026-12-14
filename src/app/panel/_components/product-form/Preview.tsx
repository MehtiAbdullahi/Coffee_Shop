import Accordion from "@/components/acordion/Acordion";
import { Motions } from "@/components/motions/Motions";
import RenderDescription from "@/components/rich-text-editor/RenderDescription";
import BtnLoader from "@/components/ui/BtnLoader";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { resetProduct } from "@/redux/store/productSlice";
import { createProduct } from "@/services/products/createProduct";
import { updateProductImages } from "@/services/products/updateProductImages";
import { uploadProductImages } from "@/services/products/uploadProductImages";
import { useRouter } from "next/navigation";
import { useState } from "react";
// Icons
import { PiImageFill } from "react-icons/pi";

import { toast } from "sonner";
import { modeType } from "../ProductTabContent";
import { updateProduct } from "@/services/products/updateProduct";

interface previewProps {
  mode: modeType;
}

const Preview = ({ mode }: previewProps) => {
  const router = useRouter();

  const dispatch = useAppDispatch();

  const { product, thumbnail, images, thumbnailUrl, imagesUrl } =
    useAppSelector((state) => state.product);

  const [loading, setLoading] = useState(false);

  const { title, price, description, more_information, SKU } = product ?? {};

  const createProductHandler = async (): Promise<void> => {
    if (loading) return;

    if (!thumbnail) {
      toast.error("Please upload a thumbnail.");
      return;
    }

    setLoading(true);

    try {
      const productId = await createProduct(product);

      const uploadedImages = await uploadProductImages({
        productId,
        thumbnail,
        images,
      });

      const updatedProduct = await updateProductImages({
        productId,
        thumbnail: uploadedImages.thumbnail,
        images: uploadedImages.images,
      });

      if (updatedProduct) {
        toast.success("Product created successfully!");
      }

      router.push("/panel/all-products");
      resetForm();
    } catch (error) {
      console.error("Create Product Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while creating the product.",
      );
    } finally {
      setLoading(false);
    }
  };

  const updateProductHandler = async (): Promise<void> => {
    if (loading) return;

    const productId = product.id;

    if (!productId) {
      toast.error("Product Id missing");
      return;
    }

    setLoading(true);

    try {
      if (thumbnail || images.length) {
        const uploaded = await uploadProductImages({
          productId,
          thumbnail,
          images,
        });

        await updateProductImages({
          productId,
          thumbnail: uploaded.thumbnail,
          images: images.length ? uploaded.images : undefined,
        });
      }

      const updatedProduct = await updateProduct({
        productId,
        product,
      });

      if (updatedProduct) {
        toast.success("Product updated successfully!");
      }

      resetForm();
      router.push("/panel/all-products");
    } catch (error) {
      console.error("Update Product Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while updeating the product.",
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    if (thumbnailUrl) {
      URL.revokeObjectURL(thumbnailUrl);
    }

    imagesUrl.forEach((url) => {
      URL.revokeObjectURL(url);
    });

    dispatch(resetProduct());
  };

  const previewThumbnail = thumbnailUrl || product.thumbnail;
  const previewImages = imagesUrl?.length ? imagesUrl : (product.images ?? []);

  return (
    <section className="container mx-auto my-12 px-2 xl:px-12">
      <div className="flex gap-12 max-lg:flex-col xl:gap-16">
        <div className="flex basis-[50%] flex-col gap-6">
          {previewThumbnail?.length ? (
            <Motions ease="smooth" x={-20} duration={0.3}>
              <img
                src={previewThumbnail}
                alt="product"
                className="border-border h-auto w-full rounded-2xl border"
              />
            </Motions>
          ) : (
            <Motions
              x={-20}
              duration={0.3}
              ease="smooth"
              classMotion="h-full flex flex-col items-center justify-center"
            >
              <PiImageFill size={60} />
              <p className="text-sm text-red-500">*Please upload a thumbnail</p>
            </Motions>
          )}

          <Motions
            y={20}
            duration={0.3}
            ease="smooth"
            amount={0.9}
            classMotion="flex flex-wrap justify-between"
          >
            {previewImages?.length ? (
              <>
                {previewImages?.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className="border-border h-40 w-32 rounded-md border bg-white object-contain p-2 max-[450px]:w-20 sm:w-42 md:w-52 lg:w-32 xl:w-44 2xl:w-52"
                    alt="product"
                  />
                ))}
              </>
            ) : (
              <div className="border-border flex w-full flex-col items-center rounded-md border p-4">
                <PiImageFill size={30} />
                <p className="text-sm text-red-500">
                  *Please upload a few images.
                </p>
              </div>
            )}
          </Motions>
        </div>
        <div className="flex basis-[50%] flex-col">
          <Motions
            x={20}
            duration={0.3}
            ease="smooth"
            amount={0.8}
            classMotion="flex flex-col gap-6"
          >
            {title?.length ? (
              <h2 className="text-2xl font-bold text-wrap md:text-3xl">
                {title}
              </h2>
            ) : (
              <h2 className="text-2xl font-bold text-wrap text-gray-400/30 md:text-3xl">
                No title has been written yet.
              </h2>
            )}
            <div className="flex gap-3">
              <span className="font-semibold">Price:</span>
              {price?.length ? (
                <span>${price}</span>
              ) : (
                <span className="text-gray-400/50">No price is listed.</span>
              )}
            </div>
            <div className="flex gap-3">
              <span className="font-semibold">SKU:</span>
              {SKU?.length ? (
                <span>{SKU}</span>
              ) : (
                <span className="text-gray-400/50">No SKU is listed.</span>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-semibold">Description:</span>
              <p className="max-h-100 overflow-y-auto leading-8">
                {description ? (
                  <RenderDescription content={description} />
                ) : (
                  <span className="text-gray-400/50">
                    No descriptions have been written yet.
                  </span>
                )}
              </p>
            </div>
          </Motions>
          <Motions y={20} duration={0.3} ease="smooth" amount={0.5}>
            <div className="mt-6 flex flex-wrap gap-4 max-md:justify-center">
              <button
                type="button"
                className="border-primary/30 bg-primary hover:bg-primary group relative z-10 flex w-44 items-center justify-center gap-2 rounded-md border p-3 font-semibold text-white transition hover:scale-105 hover:text-white active:scale-[0.98]"
              >
                <span>Add To Cart</span>
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </button>
              <button
                type="button"
                className="border-primary text-primary hover:bg-primary group flex w-44 items-center justify-center gap-2 rounded-md border-2 p-3 font-semibold transition hover:scale-105 hover:text-white active:scale-[0.98]"
              >
                Buy Now
              </button>
            </div>
          </Motions>
          {more_information?.length ? (
            <Motions y={20} duration={0.3} ease="smooth" amount={0.5}>
              <Accordion items={more_information ?? []} />
            </Motions>
          ) : (
            <Motions y={20} duration={0.3} ease="smooth" amount={0.5}>
              <Accordion
                items={[
                  { id: 1, title: "No accordion has been made.", content: [] },
                ]}
              />
            </Motions>
          )}
        </div>
      </div>
      <div className="border-border my-12 flex items-center justify-center border-t py-12 text-center">
        {mode === "create" ? (
          <Motions classMotion="" delay={0.25} duration={0.5} y={20}>
            <button
              disabled={loading}
              onClick={createProductHandler}
              className="group bg-primary md:hover:shadow-primary/30 relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-md px-6 py-3 font-semibold text-white transition-all duration-300 active:scale-[0.98] sm:px-8 sm:py-4 md:hover:shadow-xl"
            >
              <span className="relative z-10 text-sm md:text-xl">
                {loading ? <BtnLoader /> : "Create Product"}
              </span>

              {/* Hover shine effect */}
              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
          </Motions>
        ) : (
          <Motions classMotion="" delay={0.25} duration={0.5} y={20}>
            <button
              disabled={loading}
              onClick={updateProductHandler}
              className="group bg-primary md:hover:shadow-primary/30 relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-md px-6 py-3 font-semibold text-white transition-all duration-300 active:scale-[0.98] sm:px-8 sm:py-4 md:hover:shadow-xl"
            >
              <span className="relative z-10 text-sm md:text-xl">
                {loading ? <BtnLoader /> : "Update Product"}
              </span>

              {/* Hover shine effect */}
              <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>
          </Motions>
        )}
      </div>
    </section>
  );
};

export default Preview;
