import sharp from "sharp";
import { processImage } from "../services/image.service.js";

async function testImage() {
  console.log("Iniciando testes de processamento...");

  const original = await sharp({
    create: {
      width: 2000,
      height: 3000,
      channels: 3,
      background: "#eab308",
    },
  })
    .png()
    .toBuffer();

  console.log("[OK] Imagem PNG de teste criada");

  const cover = await processImage(original, "cover");
  const coverMetadata = await sharp(cover).metadata();

  if (
    coverMetadata.format !== "webp" ||
    coverMetadata.width !== 800 ||
    coverMetadata.height !== 1200
  ) {
    throw new Error("Falha no processamento da capa");
  }

  console.log("[OK] Capa convertida para WebP");
  console.log(
    `Dimensões: ${coverMetadata.width}x${coverMetadata.height}`
  );

  const page = await processImage(original, "page");
  const pageMetadata = await sharp(page).metadata();

  if (
    pageMetadata.format !== "webp" ||
    pageMetadata.width !== 1600 ||
    pageMetadata.height !== 2400
  ) {
    throw new Error("Falha no processamento da página");
  }

  console.log("[OK] Página convertida para WebP");
  console.log(
    `Dimensões: ${pageMetadata.width}x${pageMetadata.height}`
  );

  const smallImage = await sharp({
    create: {
      width: 400,
      height: 600,
      channels: 3,
      background: "#111111",
    },
  })
    .png()
    .toBuffer();

  const smallCover = await processImage(smallImage, "cover");
  const smallMetadata = await sharp(smallCover).metadata();

  if (
    smallMetadata.width !== 400 ||
    smallMetadata.height !== 600
  ) {
    throw new Error("A imagem foi ampliada indevidamente");
  }

  console.log("[OK] Imagem pequena não foi ampliada");

  let invalidRejected = false;

  try {
    await processImage(Buffer.from("arquivo inválido"), "cover");
  } catch {
    invalidRejected = true;
  }

  if (!invalidRejected) {
    throw new Error("Arquivo inválido foi aceito");
  }

  console.log("[OK] Arquivo inválido rejeitado");

  console.log("Todos os testes foram concluídos!");
}

testImage().catch((error) => {
  console.error("Falha no teste de imagem:", error);
  process.exitCode = 1;
});