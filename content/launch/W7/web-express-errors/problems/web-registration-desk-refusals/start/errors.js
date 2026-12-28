// The one error handler of the desk. So far only the 404 was tried.
export function answerError(err, req, res, next) {
  res.status(err.status ?? 500).json({ error: err.message });
}
