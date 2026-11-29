import ImageSlider from "@/components/image-slider/ImageSlider";
import "../globals.css";
import React from "react";
import { images } from "./_data";
import { Motions } from "@/components/motions/Motions";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <main className="relative z-0 flex min-h-screen w-full overflow-hidden bg-linear-to-br from-[#1C100B] via-[#4A2C20] to-[#8B5E3C]">
        <div className="my-auto flex h-full w-full flex-row-reverse items-center justify-between">
          <img
            src="/images/backgrounds/hero-bg-pattern.webp"
            alt="coffee-leaf"
            className="absolute -right-10 -bottom-20 h-auto rotate-x-180 opacity-50 max-lg:w-90"
          />
          <section className="relative z-30 container mx-auto flex justify-center px-4 md:px-6 xl:px-12">
            <div className="bg-bg-primary flex items-center overflow-hidden rounded-sm w-full">
              <Motions
                x={-20}
                ease="snappy"
                duration={1}
                classMotion="group h-full relative basis-[50%] overflow-hidden max-lg:hidden"
              >
                <ImageSlider images={images} />
              </Motions>
              {children}
            </div>
          </section>
          <img
            src="/images/backgrounds/hero-bg-pattern.webp"
            alt="coffee-leaf"
            className="absolute -top-10 -left-14 h-auto rotate-y-180 opacity-70 max-lg:w-90"
          />
        </div>
      </main>
    </>
  );
};

export default RootLayout;
