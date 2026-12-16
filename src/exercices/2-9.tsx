import { z } from "zod";

export const ContactSchema = z.object({
  email: z.email(),
  message: z.string().trim().min(10),
  newsletter: z.boolean().default(false),
});

export type Contact = z.infer<typeof ContactSchema>;
