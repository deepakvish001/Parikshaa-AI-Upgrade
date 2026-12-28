// server.js calls this once for each limit.
export function portions({ max = 1, of }) {
  const taken = new Map();

  return (req, res, next) => {
    const customer = req.get("X-Customer");
    if (!customer) return res.status(400).json({ error: "Which customer?" });

    const count = taken.get(customer) ?? 0;
    if (count >= max) return res.status(429).json({ error: `No more ${of} today`, max });

    taken.set(customer, count + 1);
    next();
  };
}
