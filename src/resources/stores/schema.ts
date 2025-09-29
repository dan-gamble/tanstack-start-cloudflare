import { z } from "zod";

export const StoreSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  address1: z.string().min(1),
  address2: z.string(),
  city: z.string(),
  postcode: z.string(),
});
