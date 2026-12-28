export function portions({ max = 1, of }) {
  let taken = 0;

  return (req, res, next) => {
    if (!req.get("X-Customer")) return res.status(400).json({ error: "Which customer?" });
    if (taken >= max) return res.status(429).json({ error: `No more ${of} today`, max });
    taken += 1;
    next();
  };
}
