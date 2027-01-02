import { supabase } from "../config/supabase.js";
import { env } from "../config/env.js";

const bucket = supabase.storage.from(
  env.SUPABASE_STORAGE_BUCKET
);

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_MIME_TYPES = [
  "image/webp",
  "image/jpeg",
  "image/png",
] as const;

type ImageMimeType = (typeof ALLOWED_MIME_TYPES)[number];

export interface UploadImageResult {
  path: string;
  publicUrl: string;
}

export function getPublicUrl(path: string): string {
  const { data } = bucket.getPublicUrl(path);

  return data.publicUrl;
}

export async function uploadImage(
  path: string,
  file: Buffer,
  contentType: ImageMimeType = "image/webp"
): Promise<UploadImageResult> {
  if (!path.trim()) {
    throw new Error("Caminho da imagem inválido");
  }

  if (file.length === 0) {
    throw new Error("O arquivo está vazio");
  }

  if (file.length > MAX_FILE_SIZE) {
    throw new Error("A imagem excede o limite de 5 MB");
  }

  if (!ALLOWED_MIME_TYPES.includes(contentType)) {
    throw new Error("Formato de imagem não permitido");
  }

  const { data, error } = await bucket.upload(
    path,
    file,
    {
      contentType,
      cacheControl: "3600",
      upsert: false,
    }
  );

  if (error) {
    throw new Error(
      `Erro ao enviar imagem: ${error.message}`
    );
  }

  return {
    path: data.path,
    publicUrl: getPublicUrl(data.path),
  };
}

export async function deleteImage(
  path: string
): Promise<void> {
  if (!path.trim()) {
    throw new Error("Caminho da imagem inválido");
  }

  const { error } = await bucket.remove([path]);

  if (error) {
    throw new Error(
      `Erro ao excluir imagem: ${error.message}`
    );
  }
}