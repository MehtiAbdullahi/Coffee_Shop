import { createClient } from "@/lib/supabase/client";
import { ProductsType } from "@/types/products";
import { cache } from "react";

export const getProducts = cache(async (): Promise<ProductsType[]> => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("coffee_shop_products")
    .select("*");

  if (error) throw new Error(error.message);

  const products = (data ?? []).map((product: ProductsType) => {
    const { data: thumbnailData } = supabase.storage
      .from("coffee-shop-images")
      .getPublicUrl(product.thumbnail);

    const images = product.images.map((imgPath: string) => {
      const { data } = supabase.storage
        .from("coffee-shop-images")
        .getPublicUrl(imgPath);

      return data.publicUrl;
    });

    return {
      ...product,
      thumbnail: thumbnailData.publicUrl,
      images,
    };
  });

  return products;
});
