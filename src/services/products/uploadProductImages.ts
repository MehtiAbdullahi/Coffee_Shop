import { createClient } from "@/lib/supabase/client";

interface UploadImagesProps {
  productId: number;
  thumbnail: File;
  images: File[];
}

export const uploadProductImages = async ({
  productId,
  thumbnail,
  images,
}: UploadImagesProps) => {
  const supabase = createClient();

  const folder = `product_${productId}`;

  const thumbnailPath = `${folder}/thumbnail.webp`;

  const { error: thumbnailError } = await supabase.storage
    .from("coffee-shop-images")
    .upload(thumbnailPath, thumbnail, {
      contentType: "image/webp",
      upsert: true,
    });

  if (thumbnailError) {
    throw new Error(thumbnailError.message);
  }

  const imagePaths: string[] = [];

  for (let i = 0; i < images.length; i++) {
    const imagePath = `${folder}/image-${i + 1}.webp`;

    const { error } = await supabase.storage
      .from("coffee-shop-images")
      .upload(imagePath, images[i], {
        contentType: "image/webp",
        upsert: true,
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
