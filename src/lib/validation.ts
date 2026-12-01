import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be under 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid corporate email address.")
    .max(180, "Email must be under 180 characters."),
  phone: z
    .string()
    .trim()
    .max(50, "Phone number must be under 50 characters.")
    .optional()
    .or(z.literal("")),
  serviceRequired: z.enum([
    "Software Development",
    "AI & Data Solutions",
    "Embedded Systems",
    "Automation & IoT",
    "Digital Solutions",
    "Product Inquiry",
  ]),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please outline your system scope or requirements (at least 15 characters).")
    .max(3000, "Scope outline must be under 3000 characters."),
  inquiryType: z.enum(["scope", "feedback"]),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
