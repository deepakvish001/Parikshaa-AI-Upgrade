// One line for each request, written when the answer has gone: "POST /api/marks/4 200".
export function requestLog(req, res, next) {
  res.on("finish", () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode}`));
  next();
}
