"use client";
import { useEffect, useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  TagsInput,
  TagsInputContext,
  TagsInputItem,
} from "@/components/ui/tags-input";
import SelectHandler from "../../add-product/_components/SelectHandler";
import { ProductsType } from "@/types/products";
import Accordion from "@/components/acordion/Acordion";

const subCategories = ["Espresso", "Latte", "Cappuccino", "Americano", "Mocha"];

const categoryItems = [
  { label: "Select a category", value: null },
  { label: "Espresso", value: "espresso" },
  { label: "Arabica", value: "arabica" },
  { label: "Robusta", value: "robusta" },
  { label: "Single Origin", value: "single-origin" },
  { label: "Coffee Blend", value: "coffee-blend" },
  { label: "Decaf Coffee", value: "decaf" },
  { label: "Ground Coffee", value: "ground-coffee" },
  { label: "Coffee Beans", value: "coffee-beans" },
  { label: "Instant Coffee", value: "instant-coffee" },
  { label: "Cold Brew", value: "cold-brew" },
  { label: "Organic Coffee", value: "organic-coffee" },
];
const brandItems = [
  { label: "Select a brand", value: null },
  { label: "Lavazza", value: "lavazza" },
  { label: "Illy", value: "illy" },
  { label: "Starbucks", value: "starbucks" },
  { label: "Nespresso", value: "nespresso" },
  { label: "Nescafé", value: "nescafe" },
  { label: "Peet's Coffee", value: "peets-coffee" },
  { label: "Costa Coffee", value: "costa-coffee" },
  { label: "illy", value: "illy" },
  { label: "Kimbo", value: "kimbo" },
  { label: "Segafredo", value: "segafredo" },
  { label: "Jacobs", value: "jacobs" },
  { label: "Dallmayr", value: "dallmayr" },
  { label: "Tchibo", value: "tchibo" },
  { label: "Blue Bottle Coffee", value: "blue-bottle" },
  { label: "Death Wish Coffee", value: "death-wish" },
];

const General = ({ data }: { data?: ProductsType }) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    data?.sub_category ?? [],
  );
  const [title, setTitle] = useState(data?.title ?? "");
  const [productStock, setProductStock] = useState(data?.stock ?? "");
  const [accorionOpenId, setAccorionOpenId] = useState<number | null>(1);
  const [accordionContentIndex, setAccordionContentIndex] = useState<number>(0);
  const [accordionTitle, setAccordionTitle] = useState<string>("");
  const [descTitle, setDescTitle] = useState<string>("");
  const [accordionDesc, setAccordionDesc] = useState<string>("");

  useEffect(() => {
    const currentAccordion = data?.more_information.find(
      (item) => item.id === accorionOpenId,
    );
    setAccordionTitle(currentAccordion?.title ?? "");
    const currentContent = currentAccordion?.content[accordionContentIndex];
    setDescTitle(currentContent?.title ?? "");
    setAccordionDesc(currentContent?.text ?? "");
  }, [data, accorionOpenId, accordionContentIndex]);

  return (
    <>
      <h2 className="text-2xl font-bold max-md:text-center md:text-3xl lg:text-4xl">
        General Information
      </h2>
      <div className="">
        <form
          action=""
          className="[&>div]:not-first:border-t-border py-12 [&_input]:shadow [&_input]:shadow-black/10 [&_input]:transition [&_input]:outline-none [&_input]:focus:border-black [&>div]:not-first:border-t"
        >
          <div className="items-center py-8">
            <div className="flex justify-between max-md:flex-col xl:w-3/5">
              <label
                htmlFor="product-title"
                className="text-xl font-semibold max-md:mb-6 lg:text-3xl"
              >
                Product Title
              </label>
              <input
                type="text"
                id="product-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border-border text-primary w-full basis-[45%] rounded-md border-2 p-2 placeholder:text-sm placeholder:text-black/30"
                placeholder="Write a unique name for product"
              />
            </div>
          </div>
          <div className="">
            <div className="flex justify-between py-8 max-md:flex-col xl:w-3/5">
              <h3 className="text-xl font-semibold max-md:mb-6 lg:text-3xl">
                Category
              </h3>
              <div className="flex w-full basis-[45%] flex-col gap-6 [&>div]:flex [&>div]:flex-col [&>div]:gap-2">
                <div className="">
                  <span className="text-sm">Category</span>

                  <SelectHandler
                    stClass="w-full border-border font-semibold"
                    sgClass="bg-white"
                    value={data?.category ?? ""}
                    items={categoryItems}
                  />
                </div>
                <div className="">
                  <span className="text-sm">Brand</span>
                  <SelectHandler
                    stClass="w-full border-border font-semibold"
                    sgClass="bg-white"
                    value={data?.brand ?? ""}
                    items={brandItems}
                  />
                </div>
                <div className="">
                  <Field className="w-full">
                    <FieldLabel>Sub Category</FieldLabel>
                    <TagsInput
                      value={selectedCategories}
                      readOnly
                      onValueChange={(details) =>
                        setSelectedCategories(details.value)
                      }
                      editable={false}
                      className="w-full"
                    >
                      <TagsInputContext>
                        {({ value }) =>
                          value.map((tag, index) => (
                            <TagsInputItem key={tag} index={index} value={tag}>
                              {tag}
                            </TagsInputItem>
                          ))
                        }
                      </TagsInputContext>
                    </TagsInput>

                    <div className="flex flex-wrap gap-2">
                      {subCategories
                        .filter((item) => !selectedCategories.includes(item))
                        .map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() =>
                              setSelectedCategories((prev) => [...prev, item])
                            }
                            className="hover:bg-primary cursor-pointer rounded-md border px-3 py-1 text-sm transition hover:text-white"
                          >
                            + {item}
                          </button>
                        ))}
                    </div>
                  </Field>
                </div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="flex justify-between py-8 max-md:flex-col xl:w-3/5">
              <label
                htmlFor="product-stock"
                className="text-xl font-semibold max-md:mb-6 lg:text-3xl"
              >
                Product stock
              </label>
              <input
                type="number"
                className="border-border basis-[45%] rounded-md border-2 p-2 placeholder:text-sm"
                placeholder="100"
                value={productStock}
                onChange={(e) => setProductStock(e.target.value)}
                id="product-stock"
              />
            </div>
          </div>
          <div className="py-8">
            <span className="text-xl font-semibold max-md:mb-6 lg:text-3xl">
              More Info (accordions)
            </span>
            <div className="my-16 flex w-full items-center justify-around gap-6 max-xl:flex-col-reverse">
              <div className="flex w-full basis-[40%] flex-col gap-4">
                <div className="mb-6 flex flex-col gap-2">
                  <label htmlFor="accordion-title" className="text-md">
                    Accordion Title
                  </label>
                  <input
                    type="text"
                    value={accordionTitle}
                    onChange={(e) => setAccordionTitle(e.target.value)}
                    id="accordion-title"
                    className="border-border rounded-md border-2 p-2 placeholder:text-sm"
                    placeholder="Accordion Title"
                  />
                </div>
                <div className="mb-6 flex flex-col gap-2">
                  <label htmlFor="description-title" className="text-md">
                    Description Title
                  </label>
                  <input
                    type="text"
                    value={descTitle}
                    onChange={(e) => setDescTitle(e.target.value)}
                    id="description-title"
                    className="border-border rounded-md border-2 p-2 placeholder:text-sm"
                    placeholder="Description Title"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="accordion-desc" className="text-md">
                    Description
                  </label>
                  <textarea
                    id="accordion-desc"
                    value={accordionDesc}
                    onChange={(e) => setAccordionDesc(e.target.value)}
                    className="border-border rounded-md border-2 p-2 placeholder:text-sm"
                    placeholder="Accordion Description"
                  />
                </div>
              </div>
              {data && (
                <div className="min-w-0 max-md:w-full">
                  <Accordion
                    items={data?.more_information ?? []}
                    setIndex={setAccordionContentIndex}
                    setId={setAccorionOpenId}
                    mode="edit"
                  />
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default General;
