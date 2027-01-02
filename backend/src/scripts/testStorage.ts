import { randomUUID } from "node:crypto";

import {
  uploadImage,
  getPublicUrl,
  deleteImage,
} from "../services/storage.service.js";

async function testStorage() {
  const path = `tests/${randomUUID()}.png`;

  // Imagem PNG de 1x1 pixel para teste
  const image = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=",
    "base64"
  );

  let uploaded = false;

  try {
    console.log("Iniciando teste do Supabase Storage...");

    const result = await uploadImage(
      path,
      image,
      "image/png"
    );

    uploaded = true;

    console.log("[OK] Upload realizado");
    console.log("Caminho:", result.path);
    console.log("URL pública:", result.publicUrl);

    const publicUrl = getPublicUrl(path);

    if (publicUrl !== result.publicUrl) {
      throw new Error("URL pública inconsistente");
    }

    console.log("[OK] URL pública gerada");

    const response = await fetch(publicUrl);

    if (!response.ok) {
      throw new Error(
        `Falha ao acessar imagem: HTTP ${response.status}`
      );
    }

    const downloaded = Buffer.from(
      await response.arrayBuffer()
    );

    if (!downloaded.equals(image)) {
      throw new Error("Conteúdo da imagem inconsistente");
    }

    console.log("[OK] Imagem recuperada com sucesso");

    await deleteImage(path);

    uploaded = false;

    console.log("[OK] Imagem excluída");
    console.log("Todos os testes foram concluídos!");
  } finally {
    if (uploaded) {
      await deleteImage(path);
      console.log("Arquivo temporário removido");
    }
  }
}

testStorage().catch((error) => {
  console.error("Falha no teste de armazenamento:", error);
  process.exitCode = 1;
});