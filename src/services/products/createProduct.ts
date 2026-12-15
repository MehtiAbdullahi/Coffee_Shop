import { createClient } from "@/lib/supabase/client";
import { ProductsType } from "@/types/products";

export const createProduct = async (product: Partial<ProductsType>) => {
  const {
    title,
    description,
    price,
    rate,
    category,
    sub_category,
    brand,
    SKU,
    more_information,
    stock,
  } = product;

  const supabase = createClient();

  const { data, error } = await supabase
    .from("coffee_shop_products")
    .insert({
      title,
      description,
      price,
      rate,
      SKU,
      more_information,
      stock: stock ?? 0,
      brand,
      sub_category,
      category,
    })
    .select("id")
    .single();

  if (error) throw new Error(error.message);

  return data.id;
};
