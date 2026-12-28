import { z } from "zod";

// What each field may be. No default stands here: a PATCH must not get one.
const fields = {
  name: z.string().min(1, "A name is needed"),
  role: z.enum(["helper", "judge", "umpire"], "helper, judge or umpire"),
  active: z.boolean("true or false"),
  phone: z.string().regex(/^\d{10}$/, "10 digits, or null").nullable(),
};

// A true or false that comes as text
const Flag = z.enum(["true", "false"], "true or false").transform((text) => text === "true");

// POST /officials
export const newOfficial = z.object({
  ...fields,
  role: fields.role.default("helper"),
  active: fields.active.default(true),
  phone: fields.phone.default(null),
});

// PATCH /officials/:id?preview=true
export const officialChange = z
  .object(fields)
  .partial()
  .refine((change) => Object.keys(change).length > 0, "Nothing to change");
export const idParams = z.object({
  id: z.string().regex(/^[1-9]\d*$/, "A whole number from 1").transform(Number),
});
export const changeQuery = z.object({ preview: Flag.default(false) });

// GET /officials?role=judge&active=true
export const listQuery = z.object({ role: fields.role.optional(), active: Flag.optional() });
