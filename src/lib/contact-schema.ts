import * as z from "zod/mini";
import { contact } from "@/data/content";

/**
 * Contact form validation, shared by the browser (instant feedback)
 * and the API route (the real check).
 * Uses `zod/mini` (same rules as zod, much smaller in the browser bundle).
 */
export const contactSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, "Please enter your name."), z.maxLength(100, "Name is too long.")),
  email: z.email("Please enter a valid email address.").check(z.maxLength(200)),
  subject: z.enum(contact.subjects as [string, ...string[]], "Please choose a subject."),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(10, "Please write at least 10 characters."),
      z.maxLength(5000, "Message is too long (max 5000 characters)."),
    ),
  /** honeypot: hidden from people, bots tend to fill it */
  company: z.optional(z.string().check(z.maxLength(0))),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof ContactInput, string[]>> };

/** Field → messages, for showing errors under each input. */
export function fieldErrorsOf(error: z.core.$ZodError) {
  return z.flattenError(error).fieldErrors as Partial<Record<keyof ContactInput, string[]>>;
}
