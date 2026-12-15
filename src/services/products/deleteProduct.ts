"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

interface deleteProductProps {
  productId: number;
}

export const deleteProduct = async ({ productId }: deleteProductProps) => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("coffee_shop_products")
    .delete()
    .eq("id", productId)
    .select();

  if (error) {
    throw new Error(error.message);
  }

  if (!data.length) throw new Error("Product was not deleted.");

  const folder = `product_${productId}`;
  const bucket = supabase.storage.from("coffee-shop-images");

  const { data: files, error: listError } = await bucket.list(folder);

  if (listError) {
    throw new Error(listError.message);
  }

  if (files.length) {
    const paths = files.map((file) => `${folder}/${file.name}`);

    const { error: removeError } = await bucket.remove(paths);

    if (removeError) {
      throw new Error(removeError.message);
    }
  }

  revalidatePath("/panel/all-products");
};
