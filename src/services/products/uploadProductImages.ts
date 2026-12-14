import { createClient } from "@/lib/supabase/client";

interface UploadImagesProps {
  productId: number;
  thumbnail?: File | null;
  images: File[];
}

export const uploadProductImages = async ({
  productId,
  thumbnail,
  images,
}: UploadImagesProps) => {
  const supabase = createClient();

  const folder = `product_${productId}`;

  let thumbnailPath: string | undefined;

  if (thumbnail) {
    thumbnailPath = `${folder}/thumbnail-${crypto.randomUUID()}.webp`;

    const { error } = await supabase.storage
      .from("coffee-shop-images")
      .upload(thumbnailPath, thumbnail, {
        contentType: "image/webp",
      });

    if (error) {
      throw new Error(error.message);
    }
  }

  const imagePaths: string[] = [];

  for (let i = 0; i < images.length; i++) {
    const imagePath = `${folder}/image-${i + 1}-${crypto.randomUUID()}.webp`;

    const { error } = await supabase.storage
      .from("coffee-shop-images")
      .upload(imagePath, images[i], {
        contentType: "image/webp",
      });

    if (error) {
      throw new Error(error.message);
    }

    imagePaths.push(imagePath);
  }

  return {
    thumbnail: thumbnailPath,
    images: imagePaths,
  };
};
