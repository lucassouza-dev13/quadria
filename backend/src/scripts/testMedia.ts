import { randomUUID } from "node:crypto";
import sharp from "sharp";

import { processImage } from "../services/image.service.js";
import {
  uploadImage,
  deleteImage,
} from "../services/storage.service.js";

async function testMedia() {
  const path = `tests/${randomUUID()}.webp`;
  let uploaded = false;

  try {
    console.log("Iniciando teste integrado de mídia...");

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

    console.log("[OK] Imagem original criada");

    const processed = await processImage(original, "cover");

    console.log("[OK] Imagem processada");
    console.log("Tamanho original:", original.length, "bytes");
    console.log("Tamanho processado:", processed.length, "bytes");

    const result = await uploadImage(
      path,
      processed,
      "image/webp"
    );

    uploaded = true;

    console.log("[OK] Upload realizado");
    console.log("URL pública:", result.publicUrl);

    const response = await fetch(result.publicUrl);

    if (!response.ok) {
      throw new Error(`Falha no download: HTTP ${response.status}`);
    }

    const downloaded = Buffer.from(
      await response.arrayBuffer()
    );

    if (!downloaded.equals(processed)) {
      throw new Error("Integridade da imagem comprometida");
    }

    console.log("[OK] Integridade da imagem confirmada");

    const metadata = await sharp(downloaded).metadata();

    if (
      metadata.format !== "webp" ||
      metadata.width !== 800 ||
      metadata.height !== 1200
    ) {
      throw new Error("Imagem recuperada fora do padrão");
    }

    console.log("[OK] Formato e dimensões confirmados");
    console.log(
      `Imagem final: ${metadata.width}x${metadata.height}`
    );
  } finally {
    if (uploaded) {
      await deleteImage(path);
      console.log("[OK] Imagem temporária excluída");
    }
  }

  console.log("Teste integrado concluído com sucesso!");
}

testMedia().catch((error) => {
  console.error("Falha no teste integrado:", error);
  process.exitCode = 1;
});