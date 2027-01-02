import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  CORS_ORIGIN: z
    .url()
    .default("http://localhost:5173"),

  DATABASE_URL: z.url().optional(),

  SUPABASE_URL: z.url(),

  SUPABASE_SECRET_KEY: z.string().min(1),

  SUPABASE_STORAGE_BUCKET: z
    .string()
    .min(1)
    .default("quadria-media"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error(
    "Variáveis de ambiente inválidas:",
    result.error.issues
  );

  process.exit(1);
}

export const env = result.data;