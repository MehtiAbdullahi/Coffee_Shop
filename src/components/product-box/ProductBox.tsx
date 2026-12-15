import React from "react";
import { Card3D, Card3DBody } from "../ui/card-3d";
// Icons
import Heart from "@/assets/icons/heart.svg";
import { LuStar } from "react-icons/lu";

import Link from "next/link";
import { Motions } from "../motions/Motions";
import DeleteProductButton from "./DeleteProductButton";

type ProductBoxProps = {
  id: number;
  thumbnail?: string;
  title?: string;
  price?: string;
  rate?: number; // ۰ تا ۵
  edit?: boolean;
  is_available: boolean;
};

const ProductBox = ({
  id,
  thumbnail = "/images/products/coffee4.webp",
  title = "Barista",
  price = "$200",
  rate = 4,
  edit = false,
  is_available,
}: ProductBoxProps) => {
  return (
    <Motions y={20} duration={1} amount={0.3}>
      <span>
        <Card3D className="h-full w-full min-w-0 p-2 md:p-6">
          {/* group/card: برای اینکه عکس بفهمد موس روی پنل پایین است */}
          <Card3DBody className="group/card bg-card text-card-foreground flex h-full w-full max-w-sm flex-col transform-3d">
            {/* ================= عکس ================= */}
            <Link
              href={edit ? `edit-product/${id}` : `/product/${id}`}
              className="group/img relative w-full shrink-0 transition-transform duration-300 ease-out transform-3d hover:group-has-[[data-panel]:hover]/card:translate-y-2 hover:group-has-[[data-panel]:hover]/card:-translate-z-10 hover:group-has-[[data-panel]:hover]/card:brightness-90"
            >
              {/* با هاور روی عکس: کمی جلو می‌آید و داخل قاب زوم می‌شود */}
              <div className="overflow-hidden rounded-t-xl shadow-lg transition-all duration-300 ease-out group-hover/img:translate-z-8 group-hover/img:scale-[1.03] group-hover/img:shadow-2xl">
                <img
                  src={thumbnail}
                  alt={title}
                  className="aspect-square w-full cursor-pointer object-cover transition-transform duration-500 ease-out group-hover/img:scale-110"
                />
              </div>
              {!edit && (
                <button
                  type="button"
                  aria-label="Add to favorites"
                  className="absolute top-3 right-3 z-10 translate-z-16 min-[450px]:top-5 min-[450px]:right-5"
                >
                  <Heart className="cursor-pointer transition hover:scale-125 hover:rotate-12" />
                </button>
              )}
            </Link>
            {/* ================= پنل پایین ================= */}
            <div
              data-panel
              className="group/panel flex flex-1 flex-col transform-3d"
            >
              {/* لایه‌ی داخلی با هاور بالا و جلو می‌آید */}
              <div className="bg-products-bg border-border flex flex-1 flex-col justify-between rounded-b-xl border-2 p-2 transition-all duration-300 ease-out transform-3d group-hover/panel:-translate-y-3 group-hover/panel:translate-z-14 group-hover/panel:rounded-xl group-hover/panel:shadow-2xl min-[530px]:px-5 sm:p-4 sm:py-4">
                <div className="flex flex-wrap items-center justify-end gap-2 min-[460px]:justify-between sm:py-3">
                  <span className="truncate text-[11px] font-bold min-[500px]:text-sm sm:text-xl">
                    {title}
                  </span>
                  <span className="text-sm font-semibold min-[530px]:text-xl">
                    ${price}
                  </span>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-end gap-2 pt-4 min-[450px]:justify-between sm:pt-6">
                  {edit ? (
                    <Link
                      href={`edit-product/${id}`}
                      className="bg-primary cursor-pointer rounded-sm p-2 text-[12px] font-semibold text-nowrap text-white transition hover:brightness-110 active:scale-95 sm:text-sm md:px-4 md:py-2"
                    >
                      Edit Product
                    </Link>
                  ) : (
                    <>
                      {is_available ? (
                        <button
                          type="button"
                          className="bg-primary cursor-pointer rounded-sm p-2 text-[12px] font-semibold text-nowrap text-white transition hover:brightness-110 active:scale-95 max-[460px]:hidden sm:text-sm md:px-4 md:py-2"
                        >
                          Add to cart
                        </button>
                      ) : (
                        <button
                          disabled={true}
                          type="button"
                          className="bg-primary cursor-pointer rounded-sm p-2 text-[12px] font-semibold text-nowrap text-white transition hover:brightness-110 active:scale-95 max-[460px]:hidden sm:text-sm md:px-4 md:py-2"
                        >
                          Not Availabe
                        </button>
                      )}
                    </>
                  )}

                  {edit ? (
                    <DeleteProductButton productId={id} />
                  ) : (
                    <div className="flex basis-[35%] justify-between">
                      {Array.from({ length: 5 }, (_, i) =>
                        i < rate ? (
                          <LuStar
                            key={i}
                            className="h-3 w-3 fill-[#eab308] text-[#eab308] sm:h-4 sm:w-4"
                          />
                        ) : (
                          <LuStar
                            key={i}
                            className="h-3 w-3 text-[#eab308] sm:h-4 sm:w-4"
                          />
                        ),
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card3DBody>
        </Card3D>
      </span>
    </Motions>
  );
};

export default ProductBox;
