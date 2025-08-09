import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().min(2),
  company: z.string().min(2),
  email: z.string().email(),
  role: z.string().min(2),
  country: z.string().min(2),
  message: z.string().min(10),
  website: z.string().optional() // honeypot
})

export const appointmentSchema = z.object({
  date: z.string().min(1),
  time: z.string().min(1),
  goal: z.enum(["Buyer","Supplier"]),
  industry: z.string().min(1),
  advisor: z.string().optional(),
  name: z.string().min(2),
  company: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  website: z.string().optional() // honeypot
})

export const leadRequestSchema = z.object({
  persona: z.enum(["Buyer","Supplier"]),
  industry: z.string(),
  budget: z.string().optional(),
  regions: z.array(z.string()).optional(),
  criteria: z.string().optional(),
  website: z.string().optional() // honeypot
})
