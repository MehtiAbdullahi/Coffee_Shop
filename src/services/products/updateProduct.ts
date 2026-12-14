import { createClient } from "@/lib/supabase/client";
import type { ProductsType } from "@/types/products";

interface updateProductProps {
  product: Partial<ProductsType>;
  productId: number;
}

export const updateProduct = async ({
  product,
  productId,
}: updateProductProps) => {
  const supabase = createClient();

  const {
    title,
    description,
    price,
    rate,
    SKU,
    more_information,
    stock,
    brand,
    sub_category,
    category,
  } = product;

  const { data, error } = await supabase
    .from("coffee_shop_products")
    .update({
      title,
      description,
      price,
      rate,
      SKU,
      more_information,
      stock,
      brand,
      sub_category,
      category,
    })
    .eq("id", productId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
