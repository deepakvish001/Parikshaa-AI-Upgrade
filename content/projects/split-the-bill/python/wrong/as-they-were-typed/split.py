# The sums, and nothing else: no database, no requests. Whole paise in, whole paise out.


def by_shares(amount, shares):
    """Splits `amount` by shares, {member: share}. What does not divide goes out paisa by paisa, in the order of the names."""
    whole = sum(shares.values())
    parts = [{"member": member, "owes": amount * shares[member] // whole} for member in shares]
    left = amount - sum(p["owes"] for p in parts)
    for part in parts[:left]:
        part["owes"] += 1
    return sorted(parts, key=lambda p: p["member"])


def parts_of(expense):
    """The parts of an expense, or None when they do not make the amount."""
    if expense["how"] == "exact":
        parts = [{"member": member, "owes": owes} for member, owes in sorted(expense["exact"].items())]
        return parts if sum(p["owes"] for p in parts) == expense["amount"] else None
    # To split equally is to give everybody one share.
    shares = expense["shares"] if expense["how"] == "shares" else {member: 1 for member in expense["among"]}
    return by_shares(expense["amount"], shares) if shares else None


def settle(balances):
    """Who owes most pays whom most is owed, until nobody owes. `balances` is in the order of the names, which decides ties."""
    left = {b["member"]: b["balance"] for b in balances}
    payments = []
    while any(left.values()):
        giver, taker = min(left, key=left.get), max(left, key=left.get)
        amount = min(-left[giver], left[taker])
        left[giver] += amount
        left[taker] -= amount
        payments.append({"from": giver, "to": taker, "amount": amount})
    return payments
