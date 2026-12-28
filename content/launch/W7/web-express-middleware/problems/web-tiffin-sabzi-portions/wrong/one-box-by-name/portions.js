const taken = new Map();

export function portions({ max = 1, of }) {
  return (req, res, next) => {
    const customer = req.get("X-Customer");
    if (!customer) return res.status(400).json({ error: "Which customer?" });

    const key = `${customer} ${of}`;
    const count = taken.get(key) ?? 0;
    if (count >= max) return res.status(429).json({ error: `No more ${of} today`, max });

    taken.set(key, count + 1);
    next();
  };
}
