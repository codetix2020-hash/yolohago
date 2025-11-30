import { z } from "zod";
import { BARCELONA_DISTRICTS } from "../constants/barcelona-districts";

export const createJobSchema = z.object({
  title: z.string().min(10, "El título debe tener al menos 10 caracteres").max(100),
  description: z.string().min(30, "La descripción debe tener al menos 30 caracteres").max(2000),
  categoryId: z.string().cuid("ID de categoría inválido"),
  location: z.enum(BARCELONA_DISTRICTS as [string, ...string[]]),
  address: z.string().max(200).optional(),
  budget: z.number().positive().optional(),
  images: z.array(z.string().url()).max(5, "Máximo 5 imágenes").optional(),
});

export const createBidSchema = z.object({
  price: z.number().positive().min(1, "El precio debe ser mayor a 0"),
  message: z.string().min(20, "El mensaje debe tener al menos 20 caracteres").max(1000),
  estimatedDays: z.number().int().positive().optional(),
});

export const createReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

export const updateProfessionalProfileSchema = z.object({
  bio: z.string().max(1000).optional(),
  phone: z.string().max(20).optional(),
  serviceZones: z.array(z.enum(BARCELONA_DISTRICTS as [string, ...string[]])).min(1),
  categoryIds: z.array(z.string().cuid()).min(1),
});

