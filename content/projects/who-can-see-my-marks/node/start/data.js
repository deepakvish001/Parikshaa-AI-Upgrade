// The results. It is finished. You always get a copy: only change() changes what is kept.
const results = new Map(
  [
    { id: "r1", student: "riya", subject: "maths", marks: 78, published: true, note: "Copy checked twice" },
    { id: "r2", student: "riya", subject: "physics", marks: 64, published: true, note: "" },
    { id: "r3", student: "aman", subject: "maths", marks: 91, published: true, note: "Best in the class" },
    { id: "r4", student: "aman", subject: "physics", marks: 38, published: false, note: "Ask Khan about question 4" },
    { id: "r5", student: "zoya", subject: "maths", marks: 55, published: false, note: "" },
    { id: "r6", student: "riya", subject: "statistics", marks: 83, published: false, note: "Page 7 was missing" },
    { id: "r7", student: "zoya", subject: "physics", marks: 72, published: true, note: "" },
  ].map((r) => [r.id, r]),
);

export const data = {
  all: () => [...results.values()].map((r) => ({ ...r })),
  one: (id) => (results.has(id) ? { ...results.get(id) } : undefined),
  /** Lays these fields over a result. The result as it is now. */
  change: (id, fields) => {
    results.set(id, { ...results.get(id), ...fields });
    return data.one(id);
  },
};
