import { createClient } from "@/lib/supabase/server";
import type { ProductsType } from "@/types/products";
import { cache } from "react";

export const getProducts = cache(async (): Promise<ProductsType[]> => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("coffee_shop_products")
    .select("*");

  if (error) throw new Error(error.message);

  const products = (data ?? []).map((product) => {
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

export const getProductById = cache(
  async (productId: number): Promise<ProductsType | null> => {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("coffee_shop_products")
      .select("*")
      .eq("id", productId)
      .maybeSingle();

    if (error) {
      throw new Error(error.message);
    }
    if (!data) return null;

    const toUrl = (path: string) =>
      supabase.storage.from("coffee-shop-images").getPublicUrl(path).data
        .publicUrl;

    return {
      ...data,
      thumbnail: toUrl(data.thumbnail),
      images: data.images.map(toUrl),
    };
  },
);

export const getProductByCategory = cache(
  async (categroy: string, currentId: number): Promise<ProductsType[]> => {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("coffee_shop_products")
      .select("*")
      .eq("category", categroy)
      .neq("id", currentId)
      .limit(4);

    if (error) {
      throw new Error(error.message);
    }

    const products = (data ?? []).map((product) => {
      const { data: thumbnailData } = supabase.storage
        .from("coffee-shop-images")
        .getPublicUrl(product.thumbnail);

      const images = product.images.map((imgPaths: string) => {
        const { data } = supabase.storage
          .from("coffee-shop-images")
          .getPublicUrl(imgPaths);

        return data.publicUrl;
      });

      return {
        ...product,
        thumbnail: thumbnailData.publicUrl,
        images: images,
      };
    });

    return products;
  },
);
