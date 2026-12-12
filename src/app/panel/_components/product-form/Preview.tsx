import Accordion from "@/components/acordion/Acordion";
import { Motions } from "@/components/motions/Motions";
import RenderDescription from "@/components/rich-text-editor/RenderDescription";
import { useAppSelector } from "@/hooks/redux";
// Icons
import { PiImageFill } from "react-icons/pi";

const Preview = () => {
  const product = useAppSelector((state) => state.product.product);

  const {
    thumbnail,
    images,
    title,
    price,
    description,
    more_information,
    SKU,
    stock,
  } = product ?? {};

  return (
    <section className="container mx-auto my-12 px-2 xl:px-12">
      <div className="flex gap-12 max-lg:flex-col xl:gap-16">
        <div className="flex basis-[50%] flex-col gap-6">
          {thumbnail?.length ? (
            <Motions x={-20} ease="soft" duration={1}>
              <img
                src={thumbnail}
                alt="product"
                className="border-border h-auto w-full rounded-2xl border"
              />
            </Motions>
          ) : (
            <Motions
              x={-20}
              ease="soft"
              duration={1}
              classMotion="h-full flex flex-col items-center justify-center"
            >
              <PiImageFill size={60} />
              <p className="text-sm text-red-500">*Please upload a thumbnail</p>
            </Motions>
          )}

          <Motions
            y={20}
            duration={1}
            amount={0.9}
            classMotion="flex flex-wrap justify-between"
          >
            {images?.length ? (
              images?.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="border-border h-40 w-32 rounded-md border bg-white object-contain p-2 max-[450px]:w-20 sm:w-42 md:w-52 lg:w-32 xl:w-44 2xl:w-52"
                  alt="product"
                />
              ))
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
            duration={1}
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
          <Motions y={20} duration={1} amount={0.8}>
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
            <Motions y={20} duration={1} amount={0.5}>
              <Accordion items={more_information ?? []} />
            </Motions>
          ) : (
            <Motions y={20} duration={1} amount={0.5}>
              <Accordion
                items={[
                  { id: 1, title: "No accordion has been made.", content: [] },
                ]}
              />
            </Motions>
          )}
        </div>
      </div>
    </section>
  );
};

export default Preview;
