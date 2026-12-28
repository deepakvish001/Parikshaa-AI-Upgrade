// validate({ params, query, body }): each part that has a schema is checked.
// The clean parts go to req.valid, or all the faults go back in one answer.
export function validate(schemas) {
  return (req, res, next) => {
    const valid = {};
    const errors = [];
    for (const [part, schema] of Object.entries(schemas)) {
      const sent = schema.safeParse(req[part]);
      if (sent.success) {
        valid[part] = sent.data;
      } else {
        errors.push(...sent.error.issues.map((issue) => ({ at: [part, ...issue.path].join("."), message: issue.message })));
        break;
      }
    }
    if (errors.length > 0) return res.status(400).json({ errors });
    req.valid = valid;
    next();
  };
}
