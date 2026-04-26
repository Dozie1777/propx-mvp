import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(2),
  location: z.string().min(2),
  price: z.coerce.number().positive(),
  yieldRate: z.coerce.number().min(0),
  strategy: z.string().min(2),
  status: z.string().default("Available")
});

export const contractorSchema = z.object({
  name: z.string().min(2),
  trade: z.string().min(2),
  location: z.string().min(2),
  rating: z.coerce.number().min(0).max(5)
});
