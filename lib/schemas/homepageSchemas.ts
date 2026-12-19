// lib/schemas.ts
import { z } from "zod";

export const SHIPPING_MODES = [
  "Air freight",
  "Ocean freight",
  "Road freight",
] as const;

export type ShippingMode = (typeof SHIPPING_MODES)[number];

export const trackSchema = z.object({
  trk: z
    .string()
    .trim()
    .min(3, "Enter a tracking number")
    .max(64, "Tracking number is too long"),
});

export type TrackForm = z.infer<typeof trackSchema>;

export const quoteSchema = z.object({
  mode: z.enum(SHIPPING_MODES, { message: "Pick a shipping mode" }),
  from: z.string().trim().min(2, "Enter the origin"),
  to: z.string().trim().min(2, "Enter the destination"),
  kg: z
    .string()
    .trim()
    .min(1, "Enter a weight")
    .refine((v) => !Number.isNaN(Number(v)), "Weight must be a number")
    .refine((v) => Number(v) > 0, "Weight must be above 0")
    .refine((v) => Number(v) <= 50_000, "Contact us for loads over 50 t"),
});

export type QuoteForm = z.infer<typeof quoteSchema>;

export const TOPICS = [
  "A quote or booking",
  "Customs clearing",
  "Warehousing",
  "Airline partnership",
  "A delayed or lost shipment",
  "Something else",
] as const;

export const contactSchema = z.object({
  topic: z.enum(TOPICS, {error: "Pick a topic"}),
  name: z.string().trim().min(2, "Please enter your name"),
  company: z.string().trim().optional(),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().optional(),
  msg: z.string().trim().min(5, "Please write a short message"),
});

export type ContactForm = z.infer<typeof contactSchema>;