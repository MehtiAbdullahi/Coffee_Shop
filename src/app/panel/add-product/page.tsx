"use client";
import {
  MotionHighlight,
  MotionHighlightItem,
} from "@/components/ui/motion-highlight";
import { cn } from "cn";
import { useRouter, useSearchParams } from "next/navigation";
import Thumnail from "./_components/add-products-sections/Thumnail";
import Description from "./_components/add-products-sections/Description";
import General from "./_components/add-products-sections/General";

const tabsItem = ["General", "Thumbnail", "Description"];

const AddProduct = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeTab = searchParams.get("tab") || "General";

  const handleTabChange = (tab: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("tab", tab);

    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <section className="container mx-auto max-w-[1800px] px-2 md:px-8 lg:px-12">
      <h1 className="text-3xl font-bold">Add Product</h1>
      <div className="">
        <div className="mt-12 mb-24 flex items-center">
          <MotionHighlight
            hover
            highlightClassName="rounded-none md:bg-transparent bg-primary border-b-2 border-b-5d87ff"
            className="flex w-full items-center justify-around"
          >
            <ul className="w-full justify-around md:flex">
              {tabsItem.map((t) => {
                return (
                  <MotionHighlightItem key={t} value={t} asChild>
                    <li
                      onClick={() => handleTabChange(t)}
                      className={cn(
                        "hover:text-5d87ff relative z-10 flex-1 cursor-pointer py-2 text-center font-semibold transition max-md:py-6",
                        activeTab === t &&
                          "text-5d87ff border-b-5d87ff border-b-2",
                      )}
                    >
                      {t}
                    </li>
                  </MotionHighlightItem>
                );
              })}
            </ul>
          </MotionHighlight>
        </div>
      </div>
      <div className="">
        {activeTab === "General" && <General />}
        {activeTab === "Thumbnail" && <Thumnail />}
        {activeTab === "Description" && <Description />}
      </div>
    </section>
  );
};

export default AddProduct;
