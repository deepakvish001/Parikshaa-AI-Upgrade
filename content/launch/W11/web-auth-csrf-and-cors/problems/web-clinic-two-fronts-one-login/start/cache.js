// A small shared cache, such as many sites have in front of their server. It keeps every good answer to a GET
// that is marked "public". It gives the copy to the next one who asks for the same address,
// if every request header named in the copy's Vary is the same too. X-Cache tells what happened.
const kept = new Map(); // address -> copies, the newest first

export function cache(req, res, next) {
  if (req.method !== "GET") return next();
  const copies = kept.get(req.originalUrl) ?? [];
  const copy = copies.find((c) => c.vary.every((name) => name !== "*" && req.get(name) === c.asked[name]));
  if (copy) {
    for (const [name, value] of Object.entries(copy.headers)) res.setHeader(name, value);
    res.setHeader("X-Cache", "HIT");
    return res.end(copy.body);
  }
  res.setHeader("X-Cache", "MISS");
  const end = res.end;
  res.end = function (body, ...rest) {
    if (res.statusCode === 200 && String(res.getHeader("Cache-Control")).includes("public")) {
      const vary = String(res.getHeader("Vary") ?? "").toLowerCase().split(",").map((name) => name.trim()).filter(Boolean);
      const asked = Object.fromEntries(vary.map((name) => [name, req.get(name)]));
      kept.set(req.originalUrl, [{ vary, asked, headers: res.getHeaders(), body }, ...copies]);
    }
    return end.call(this, body, ...rest);
  };
  next();
}
