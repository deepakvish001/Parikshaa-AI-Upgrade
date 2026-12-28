// server.js calls this once for each limit.
export function portions({ max, of }) {
  const most = max || 1;
  const taken = new Map();

  return (req, res, next) => {
    const customer = req.get("X-Customer");
    if (!customer) return res.status(400).json({ error: "Which customer?" });

    const count = taken.get(customer) ?? 0;
    if (count >= most) return res.status(429).json({ error: `No more ${of} today`, max: most });

    taken.set(customer, count + 1);
    next();
  };
}
