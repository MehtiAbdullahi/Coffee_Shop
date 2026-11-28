import { createClient } from "@/lib/supabase/server";

const BUCKET_NAME = "coffee-shop-images";

export async function getImageUrl(path: string) {
  const supabase = await createClient();

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  return data.publicUrl;
}