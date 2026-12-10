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
import { MoreInformation } from "@/types/acordion";
import { cn } from "cn";
import { addProduct } from "@/redux/store/productSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import BtnLoader from "@/components/ui/BtnLoader";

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
  const dispatch = useAppDispatch();
  const { product } = useAppSelector((state) => state.product);

  const productTitle = data?.title ?? product?.title ?? "";
  const productCategory = data?.category ?? product?.category ?? "";
  const productBrand = data?.brand ?? product?.brand ?? "";
  const productSubCategory = data?.sub_category ?? product?.sub_category ?? [];
  const productStock = data?.stock ?? product?.stock ?? +"";
  const productPrice = data?.price ?? product?.price ?? "";
  const productSku = data?.SKU ?? product?.SKU ?? "";
  const productMoreInfo =
    data?.more_information ?? product?.more_information ?? [];

  const [title, setTitle] = useState(productTitle);
  const [category, setCategory] = useState<string>(productCategory);
  const [brand, setBrand] = useState<string>(productBrand);
  const [selectedCategories, setSelectedCategories] =
    useState<string[]>(productSubCategory);
  const [productStockState, setProductStockState] = useState(productStock);
  const [productPriceState, setProductPriceState] = useState(productPrice);
  const [productSkuState, setProductSkuState] = useState(productSku);

  const [accordionTitle, setAccordionTitle] = useState<string>("");
  const [descTitle, setDescTitle] = useState<string>("");
  const [accordionDesc, setAccordionDesc] = useState<string>("");
  const [accordions, setAccordions] =
    useState<MoreInformation[]>(productMoreInfo);

  const [accordionOpenId, setAccordionOpenId] = useState<number | null>(1);
  const [accordionContentIndex, setAccordionContentIndex] = useState<number>(0);

  const [error, setError] = useState({
    accordion: false,
    forms: false,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const currentAccordion = accordions.find(
      (item) => item.id === accordionOpenId,
    );
    setAccordionTitle(currentAccordion?.title ?? "");
    const currentContent = currentAccordion?.content[accordionContentIndex];
    setDescTitle(currentContent?.title ?? "");
    setAccordionDesc(currentContent?.text ?? "");
  }, [accordions, accordionOpenId, accordionContentIndex]);

  const validInputs =
    accordionTitle && descTitle && accordionDesc && accordions;

  const addAccordion = () => {
    const newId =
      accordions.length > 0
        ? Math.max(...accordions.map((item) => item.id)) + 1
        : 1;

    if (validInputs) {
      setAccordions((prev) => [
        ...prev,
        {
          id: newId,
          title: accordionTitle,
          content: [
            {
              title: descTitle,
              text: accordionDesc,
            },
          ],
        },
      ]);
      setError((prev) => ({ ...prev, forms: false }));
    } else {
      setError((prev) => ({ ...prev, forms: true }));
    }
  };

  const addSubAccordion = () => {
    if (accordionOpenId === null) return;

    const currentAccordion = accordions.find(
      (item) => item.id === accordionOpenId,
    );

    if (!currentAccordion) return;

    setAccordionContentIndex(currentAccordion.content.length);

    if (descTitle.length && accordionDesc.length) {
      setAccordions((prev) =>
        prev.map((item) =>
          item.id === accordionOpenId
            ? {
                ...item,
                content: [
                  ...item.content,
                  { title: descTitle, text: accordionDesc },
                ],
              }
            : item,
        ),
      );
      setError((prev) => ({ ...prev, accordion: false }));
    } else {
      setError((prev) => ({ ...prev, accordion: true }));
    }
  };

  const updateAccordion = () => {
    const hasThisAcc = accordions.some((acc) => acc.id === accordionOpenId);

    if (hasThisAcc && validInputs) {
      setAccordions((prev) =>
        prev.map((item) => {
          if (item.id !== accordionOpenId) return item;

          return {
            ...item,
            title: accordionTitle,
            content: item.content.map((content, index) =>
              index === accordionContentIndex
                ? {
                    title: descTitle,
                    text: accordionDesc,
                  }
                : content,
            ),
          };
        }),
      );
      setError((prev) => ({ ...prev, accordion: false }));
    } else {
      setError((prev) => ({ ...prev, accordion: true }));
    }
  };

  const removeAccordion = (accID: number) => {
    const filteredAcc = accordions.filter((acc) => acc.id !== accID);
    setAccordions(filteredAcc);
  };

  const removeSubAccordion = (subAccIndex: number) => {
    setAccordions((prev) =>
      prev.map((item) =>
        item.id === accordionOpenId
          ? {
              ...item,
              content: item.content.filter((_, index) => index !== subAccIndex),
            }
          : item,
      ),
    );
    setAccordionContentIndex(0);
  };

  const saveHander = () => {
    setLoading(true);
    dispatch(
      addProduct({
        title,
        category,
        price: productPriceState,
        brand,
        SKU: productSkuState,
        sub_category: selectedCategories,
        stock: productStockState,
        more_information: accordions,
      }),
    );
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <h2 className="text-2xl font-bold max-md:text-center md:text-3xl lg:text-4xl">
        General Information
      </h2>
      <div
        className={cn(
          "py-12",
          "[&_input]:shadow [&_input]:shadow-black/10 [&_input]:transition [&_input]:outline-none [&_input]:focus:border-black",
          "[&>div]:not-first:border-t-border [&>div]:not-first:border-t",
        )}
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
                  value={category}
                  items={categoryItems}
                  onValueChange={(value) => setCategory(value ?? "")}
                />
              </div>
              <div className="">
                <span className="text-sm">Brand</span>
                <SelectHandler
                  stClass="w-full border-border font-semibold"
                  sgClass="bg-white"
                  value={brand}
                  onValueChange={(value) => setBrand(value ?? "")}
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
              min={0}
              value={productStockState}
              onChange={(e) => setProductStockState(Number(e.target.value))}
              id="product-stock"
            />
          </div>
        </div>
        <div className="">
          <div className="flex justify-between py-8 max-md:flex-col xl:w-3/5">
            <label
              htmlFor="product-stock"
              className="text-xl font-semibold max-md:mb-6 lg:text-3xl"
            >
              Product Price
            </label>
            <input
              type="number"
              className="border-border basis-[45%] rounded-md border-2 p-2 placeholder:text-sm"
              placeholder="50$"
              value={productPriceState}
              onChange={(e) => setProductPriceState(e.target.value)}
              id="product-stock"
            />
          </div>
        </div>
        <div className="">
          <div className="flex justify-between py-8 max-md:flex-col xl:w-3/5">
            <label
              htmlFor="product-stock"
              className="text-xl font-semibold max-md:mb-6 lg:text-3xl"
            >
              Product SKU
            </label>
            <input
              type="text"
              className="border-border basis-[45%] rounded-md border-2 p-2 placeholder:text-sm"
              placeholder="COFF-ARA-350"
              value={productSkuState}
              onChange={(e) => setProductSkuState(e.target.value)}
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
                  required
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
                  required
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
                  required
                  value={accordionDesc}
                  onChange={(e) => setAccordionDesc(e.target.value)}
                  className="border-border rounded-md border-2 p-2 placeholder:text-sm"
                  placeholder="Accordion Description"
                />
              </div>
              {error.accordion && (
                <p className="text-sm text-red-500">
                  Please write down all the items.
                </p>
              )}
            </div>
            {accordions?.length !== 0 && (
              <div className="w-full basis-[40%]">
                <Accordion
                  removeSubAccordion={removeSubAccordion}
                  removeAccordion={removeAccordion}
                  items={accordions}
                  setIndex={setAccordionContentIndex}
                  setId={setAccordionOpenId}
                  mode="edit"
                />
              </div>
            )}
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              className="bg-primary hover:shadow-primary/20 cursor-pointer rounded-md p-2 px-4 text-white shadow-md transition hover:scale-105 active:scale-100"
              onClick={addAccordion}
            >
              Add Accordion
            </button>
            {accordions.length !== 0 && (
              <>
                <button
                  type="button"
                  className="cursor-pointer rounded-md bg-green-500 p-2 px-4 text-white shadow-md transition hover:scale-105 hover:shadow-green-500/20 active:scale-100"
                  onClick={updateAccordion}
                >
                  Update Accordion
                </button>
                <button
                  type="button"
                  className="cursor-pointer rounded-md bg-yellow-500 p-2 px-4 text-white shadow-md transition hover:scale-105 hover:shadow-yellow-500/20 active:scale-100"
                  onClick={addSubAccordion}
                >
                  Add Sub Accordion
                </button>
              </>
            )}
          </div>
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

export default General;
