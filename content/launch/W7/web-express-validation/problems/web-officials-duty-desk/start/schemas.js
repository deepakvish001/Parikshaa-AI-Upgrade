import { z } from "zod";

// POST /officials
export const newOfficial = z.object({
  name: z.string().min(1, "A name is needed"),
  role: z.enum(["helper", "judge", "umpire"]).default("helper"),
  active: z.boolean().default(true),
  phone: z.string().nullable().default(null),
});

// PATCH /officials/:id?preview=true
export const officialChange = newOfficial.partial();
export const idParams = z.object({ id: z.string() });
export const changeQuery = z.object({ preview: z.string().optional() });

// GET /officials?role=judge&active=true
export const listQuery = z.object({ role: z.string().optional(), active: z.string().optional() });
