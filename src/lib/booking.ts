import { z } from "zod";

import { SERVICE_NAMES } from "./clinic";

// A booking request needs a name, a reachable phone number and one of the clinic's services.
export const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Indique o seu nome.").max(120),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v.replace(/\D/g, "").length >= 9, "Indique um número de telefone válido."),
  service: z.string().refine((v) => SERVICE_NAMES.includes(v), "Escolha um serviço."),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida.")
    .optional(),
  message: z.string().trim().max(1000).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
