// The sums, and nothing else: no database, no requests. Whole paise in, whole paise out.

const byName = (a, b) => (a.member < b.member ? -1 : 1);
const total = (list) => list.reduce((n, x) => n + x, 0);

/** Splits `amount` by shares, { member: share }. What does not divide goes out paisa by paisa, in the order of the names. */
export function byShares(amount, shares) {
  const all = total(Object.values(shares));
  const parts = Object.entries(shares).map(([member, share]) => ({ member, owes: Math.floor((amount * share) / all) }));
  const left = amount - total(parts.map((p) => p.owes));
  return parts.map((p, i) => ({ ...p, owes: p.owes + (i < left ? 1 : 0) })).sort(byName);
}

/** The parts of an expense, or nothing when they do not make the amount. */
export function partsOf({ amount, how, among, shares, exact }) {
  if (how === "exact") {
    const parts = Object.entries(exact).map(([member, owes]) => ({ member, owes })).sort(byName);
    return total(parts.map((p) => p.owes)) === amount ? parts : undefined;
  }
  // To split equally is to give everybody one share.
  const by = how === "shares" ? shares : Object.fromEntries(among.map((member) => [member, 1]));
  return Object.keys(by).length === 0 ? undefined : byShares(amount, by);
}

/** Who owes most pays whom most is owed, until nobody owes. `balances` is in the order of the names, which decides ties. */
export function settle(balances) {
  const left = balances.map((b) => ({ ...b }));
  const payments = [];
  for (;;) {
    const from = left.reduce((a, b) => (b.balance < a.balance ? b : a));
    const to = left.reduce((a, b) => (b.balance > a.balance ? b : a));
    const amount = Math.min(-from.balance, to.balance);
    if (amount === 0) return payments;
    from.balance += amount;
    to.balance -= amount;
    payments.push({ from: from.member, to: to.member, amount });
  }
}
