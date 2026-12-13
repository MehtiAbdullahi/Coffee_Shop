import { createClient } from "@/lib/supabase/client";
import { ProductsType } from "@/types/products";

export const createProduct = async (product: Partial<ProductsType>) => {
  const {
    id,
    title,
    description,
    thumbnail,
    images,
    price,
    rate,
    category,
    sub_category,
    brand,
    SKU,
    more_information,
    stock,
    is_available,
  } = product;

  const supabase = createClient();

  const isAvailable = (product.stock ?? 0) > 0;

  const { data, error } = await supabase
    .from("coffee_shop_products")
    .insert({
      title,
      description,
      price,
      rate,
      SKU,
      more_information,
      stock: product.stock ?? 0,
      is_available: isAvailable,
      brand,
      sub_category,
      category,
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data.id;
};
