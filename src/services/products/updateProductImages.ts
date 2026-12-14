import { createClient } from "@/lib/supabase/client";

interface UpdateProductImagesProps {
  productId: number;
  thumbnail?: string;
  images?: string[];
}

export const updateProductImages = async ({
  productId,
  thumbnail,
  images,
}: UpdateProductImagesProps) => {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("coffee_shop_products")
    .update({
      thumbnail,
      images,
    })
    .eq("id", productId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
