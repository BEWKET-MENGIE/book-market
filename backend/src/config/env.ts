import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  FRONTEND_URL: z.string().url(),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  CHAPA_PRIVATE_KEY: z.string().min(1),
  GOOGLE_BOOKS_API_KEY: z.string().optional(),
});

export const env = envSchema.parse(process.env);