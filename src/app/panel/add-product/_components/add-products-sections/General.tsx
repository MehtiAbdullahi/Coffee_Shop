"use client";
import { useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  TagsInput,
  TagsInputContext,
  TagsInputItem,
} from "@/components/ui/tags-input";
import SelectHandler from "../SelectHandler";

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

const General = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  return (
    <>
      <h2 className="text-4xl font-bold">General Information</h2>
      <div className="">
        <form
          action=""
          className="[&>div]:not-first:border-t-border py-12 [&_input]:shadow [&_input]:shadow-black/10 [&_input]:transition [&_input]:outline-none [&_input]:focus:border-black [&>div]:not-first:border-t"
        >
          <div className="items-center py-8">
            <div className="flex justify-between lg:w-3/5">
              <label htmlFor="product-title" className="text-3xl font-semibold">
                Product Title
              </label>
              <input
                type="text"
                id="product-title"
                className="border-border text-primary w-full basis-[45%] rounded-md border-2 p-2 placeholder:text-black/30"
                placeholder="Write a unique name for product"
              />
            </div>
          </div>
          <div className="">
            <div className="flex justify-between py-8 lg:w-3/5">
              <h3 className="text-3xl font-semibold">Category</h3>
              <div className="flex w-full basis-[45%] flex-col gap-6 [&>div]:flex [&>div]:flex-col [&>div]:gap-2">
                <div className="">
                  <span className="text-sm">Category</span>

                  <SelectHandler
                    stClass="w-full border-border font-semibold"
                    sgClass="bg-white"
                    items={categoryItems}
                  />
                </div>
                <div className="">
                  <span className="text-sm">Brand</span>
                  <SelectHandler
                    stClass="w-full border-border font-semibold"
                    sgClass="bg-white"
                    items={brandItems}
                  />
                </div>
                <div className="">
                  <Field className="w-full max-w-sm">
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
            <div className="flex justify-between py-8 lg:w-3/5">
              <label htmlFor="product-stock" className="text-3xl font-semibold">
                Product stock
              </label>
              <input
                type="number"
                className="border-border basis-[45%] rounded-md border-2 p-2"
                placeholder="100"
                id="product-stock"
              />
            </div>
          </div>
          <div className="">
            <div className="flex justify-between py-8 lg:w-3/5">
              <span className="text-3xl font-semibold">
                More Info (accordions)
              </span>
              <div className="flex basis-[45%] flex-col gap-4">
                <div className="flex flex-col gap-2 mb-6">
                  <label htmlFor="accordion-title" className="text-sm">Accordion Title</label>
                  <input
                    type="text"
                    id="accordion-title"
                    className="border-border rounded-md border-2 p-2"
                    placeholder="Accordion Title"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="accordion-desc" className="text-sm">Description</label>
                  <textarea
                    id="accordion-desc"
                    className="border-border rounded-md border-2 p-2"
                    placeholder="Accordion Description"
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default General;
