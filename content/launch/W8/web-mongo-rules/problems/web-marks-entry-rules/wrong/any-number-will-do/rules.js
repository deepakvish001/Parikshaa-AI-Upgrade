// One document of the collection `marks`:
//
//   { roll: 14, subject: "Maths", marks: 35, max: 50 }

const entryRules = {
  bsonType: "object",
  required: ["roll", "subject", "marks", "max"],
  properties: {
    roll: { bsonType: "number", minimum: 1 },
    subject: { enum: ["Maths", "Science", "Hindi", "English"] },
    marks: { bsonType: "number", minimum: 0, maximum: 100 },
    max: { bsonType: "number", minimum: 1, maximum: 100 },
  },
};

/** Runs at every start, before the first request. The collection is there already. */
export async function makeRules(db) {
  await db.command({ collMod: "marks", validator: { $jsonSchema: entryRules } });
}

/** For the page only. null, or { error, field } when there are more marks than `max`. */
export function checkEntry(entry) {
  if (entry.marks > entry.max) {
    return { error: `This paper has only ${entry.max} marks`, field: "marks" };
  }
  return null;
}

/** The status for an error: 422 when the database refused the entry by its rules, else 500. */
export function statusFor(err) {
  return err.code === 121 ? 422 : 500;
}
