import sharp from "sharp";

type ImageType = "cover" | "page";

const IMAGE_CONFIG = {
  cover: {
    width: 800,
    quality: 85,
  },
  page: {
    width: 1600,
    quality: 90,
  },
} as const;

export async function processImage(
  file: Buffer,
  type: ImageType
): Promise<Buffer> {
  if (file.length === 0) {
    throw new Error("O arquivo está vazio");
  }

  const config = IMAGE_CONFIG[type];

  const image = sharp(file, {
    limitInputPixels: 40_000_000,
  });

  const metadata = await image.metadata();

  if (
    !metadata.format ||
    !["jpeg", "png", "webp"].includes(metadata.format)
  ) {
    throw new Error("Formato de imagem não permitido");
  }

  return image
    .rotate()
    .resize({
      width: config.width,
      withoutEnlargement: true,
    })
    .webp({
      quality: config.quality,
    })
    .toBuffer();
}