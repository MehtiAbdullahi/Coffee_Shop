import React, { useEffect, useState } from "react";
import ImageUploader from "../../add-product/_components/ImageUploader";
import { ProductsType } from "@/types/products";
import BtnLoader from "@/components/ui/BtnLoader";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addProduct } from "@/redux/store/productSlice";

// Icons
import { IoIosCloseCircleOutline } from "react-icons/io";

const Thumnail = ({ data }: { data?: ProductsType }) => {
  const product = useAppSelector((state) => state.product.product);
  const dispatch = useAppDispatch();

  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [urlThumbnail, setUrlThumbnail] = useState("");
  const [urlsImages, setUrlsImages] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!thumbnail) return;

    const url = URL.createObjectURL(thumbnail);

    setUrlThumbnail(url);
  }, [thumbnail]);

  useEffect(() => {
    if (images.length === 0) return;

    const urls = images.map((img) => URL.createObjectURL(img));

    setUrlsImages(urls);
  }, [images]);

  useEffect(() => {
    setUrlThumbnail(product?.thumbnail ?? "");
    setUrlsImages(product?.images ?? []);
  }, [product?.thumbnail, product?.images]);

  const saveHander = () => {
    setLoading(true);
    dispatch(
      addProduct({
        thumbnail: urlThumbnail,
        images: urlsImages,
      }),
    );
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <h2 className="text-2xl font-bold max-md:text-center md:text-3xl lg:text-4xl">
        Add Images
      </h2>
      <div className="[&>div]:not-first:border-t-border my-12 lg:my-24 [&>div]:py-6 [&>div]:not-first:border-t lg:[&>div]:py-12">
        <div className="">
          <h3 className="mb-12 text-xl font-semibold max-md:mb-6 lg:text-3xl">
            Add Product Thumbnail*
          </h3>
          <div className="flex flex-col items-center justify-center gap-4">
            <div className={data && "md:min-w-96"}>
              <ImageUploader
                files={thumbnail ? [thumbnail] : []}
                onChange={(file) => setThumbnail(file[0] ?? null)}
              />
            </div>
            {data ? (
              <div className="group relative flex justify-between gap-4 bg-white p-2">
                <img
                  src={data?.thumbnail}
                  alt="Product-Thumbnail"
                  className="h-full max-w-30 min-w-0 transition hover:scale-105"
                />
                <span
                  onClick={() => setThumbnail(null)}
                  className="absolute -top-1 -left-1 rounded-full bg-red-500 transition group-hover:flex hover:scale-105 lg:hidden"
                >
                  <IoIosCloseCircleOutline
                    className="cursor-pointer text-white"
                    size={18}
                  />
                </span>
              </div>
            ) : (
              urlThumbnail && (
                <div className="group relative flex justify-between gap-4 bg-white p-2">
                  <img
                    src={urlThumbnail}
                    alt="Product-Thumbnail"
                    className="h-full max-w-30 min-w-0 transition hover:scale-105"
                  />
                  <span
                    onClick={() => {
                      setThumbnail(null);
                      setUrlThumbnail("");
                    }}
                    className="absolute -top-1 -left-1 rounded-full bg-red-500 transition group-hover:flex hover:scale-105 lg:hidden"
                  >
                    <IoIosCloseCircleOutline
                      className="cursor-pointer text-white"
                      size={18}
                    />
                  </span>
                </div>
              )
            )}
          </div>
        </div>
        <div className="flex flex-col">
          <div className="md:min-w-96">
            <h3 className="mb-12 text-xl font-semibold max-md:mb-6 lg:text-3xl">
              Add More Product Photos*
            </h3>
            <ImageUploader files={images} onChange={setImages} maxFiles={3} />
          </div>
          {data ? (
            <div className="mt-16 flex flex-wrap justify-center gap-4">
              {data.images?.map((img, i) => (
                <div
                  key={i}
                  className="group border-border relative flex items-center justify-center rounded-md border bg-white"
                >
                  <img
                    src={img}
                    className="h-auto w-48 transition"
                    alt="product-images "
                  />
                  <span className="absolute -top-2 -left-2 rounded-full bg-red-500 transition group-hover:flex hover:scale-105 lg:hidden">
                    <IoIosCloseCircleOutline
                      className="cursor-pointer text-white"
                      size={18}
                    />
                  </span>
                </div>
              ))}
            </div>
          ) : (
            urlsImages && (
              <div className="mt-16 flex flex-wrap justify-center gap-4">
                {urlsImages?.map((img, i) => (
                  <div
                    key={i}
                    className="group border-border relative flex items-center justify-center rounded-md border bg-white"
                  >
                    <img
                      src={img}
                      className="h-auto w-48 transition"
                      alt="product-images "
                    />
                    <span
                      onClick={() => {
                        const imagesState = images.filter(
                          (_, index) => index !== i,
                        );
                        setImages(imagesState);
                        const urlsImagesState = urlsImages.filter(
                          (_, index) => index !== i,
                        );
                        setUrlsImages(urlsImagesState);
                      }}
                      className="absolute -top-2 -left-2 rounded-full bg-red-500 transition group-hover:flex hover:scale-105 lg:hidden"
                    >
                      <IoIosCloseCircleOutline
                        className="cursor-pointer text-white"
                        size={18}
                      />
                    </span>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
        <div
          onClick={saveHander}
          className="flex items-center justify-center py-12 text-center"
        >
          <button className="cursor-pointer rounded-md bg-green-600 px-6 py-2 text-white shadow-md transition hover:scale-105 hover:shadow-green-600/30 active:scale-100">
            {loading ? <BtnLoader size="sm" /> : "Save"}
          </button>
        </div>
      </div>
    </>
  );
};

export default Thumnail;
