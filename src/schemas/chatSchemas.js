import { z } from "zod";

export const chatSchema = z.object({
  message: z.string().min(1).max(6000),
  sessionId: z.string().min(1).max(120).optional(),
  day: z.number().int().min(1).max(18).optional(),
  location: z.string().max(120).optional(),
  character: z.string().max(120).optional(),
  topic: z.string().max(180).optional(),
  weapon: z.string().max(120).optional(),
  timeline: z.string().max(180).optional(),
  language: z.string().max(60).optional(),
  stream: z.boolean().optional().default(true)
});

export const travelSchema = z.object({
  sessionId: z.string().min(1).max(120).optional(),
  day: z.number().int().min(1).max(18),
  location: z.string().max(120).optional(),
  character: z.string().max(120).optional(),
  topic: z.string().max(180).optional(),
  weapon: z.string().max(120).optional()
});
