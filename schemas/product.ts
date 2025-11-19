// schemas/product.ts
import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  sku: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  quantity: z.number().int().nonnegative(),
  price: z.number().nonnegative(),
  createdAt: z.number().optional(),
  updatedAt: z.number().optional(),
});

export const productCreateSchema = productSchema.pick({
  name: true,
  sku: true,
  description: true,
  quantity: true,
  price: true,
});

export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type Product = z.infer<typeof productSchema>;
