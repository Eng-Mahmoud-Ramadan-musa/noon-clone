import z from "zod";

export const productSchema = z.object({
  name: z.string().min(2),
  price: z.string().min(1),
  description: z.string().min(5),
  category: z.string().min(2),
  image: z.any(),
});

export type ProductFormValues = z.infer<typeof productSchema>;
