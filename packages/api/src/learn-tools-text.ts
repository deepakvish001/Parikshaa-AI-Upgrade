import type { z } from "zod";

/** One line a learner writes: no control character and no half of a character, neither of which the database keeps. */
export const storable = <T extends z.ZodType<string>>(text: T): T => text.refine((s) => !/[\p{Cc}\p{Cs}]/u.test(s), "has a character that cannot be kept");
