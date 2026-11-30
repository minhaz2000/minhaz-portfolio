import { z } from "zod";
import { contact } from "@/data/content";

/**
 * Contact form validation, shared by the browser (instant feedback)
 * and the API route (the real check).
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(200),
  subject: z.enum(contact.subjects as [string, ...string[]], "Please choose a subject."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(5000, "Message is too long (max 5000 characters)."),
  /** honeypot: hidden from people, bots tend to fill it */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof ContactInput, string[]>> };
