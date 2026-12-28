// So far this looks at the body alone and passes the rest on as it came.
export function validate({ params, query, body }) {
  return (req, res, next) => {
    req.valid = { params: req.params, query: req.query, body: req.body };
    if (body !== undefined) {
      const sent = body.safeParse(req.body);
      if (!sent.success) return res.status(400).json({ errors: [{ at: "body", message: "Something is wrong" }] });
      req.valid.body = sent.data;
    }
    next();
  };
}
