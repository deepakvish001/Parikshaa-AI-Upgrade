"""The tables of the lab "Riders and orders" (content/labs/delivery-riders): one evening in a town we made up, from a fixed seed.

    python3 docs/content/tools/lab_delivery_riders.py     (needs numpy)

Writes riders.csv and orders.csv, the learner's, and other-riders.csv and other-orders.csv, the second pair a check also
runs on: fewer riders, other orders, and a last rider who is nearest to no order. Most riders wait at the market, while
the orders come from all over the town. The streets run only along and across. No order has two nearest riders, and no
ride is of exactly 2 km, so nothing hangs on a rounding. Run again, it writes the same bytes.
"""
import numpy as np

from lab_table import folder, write

OUT = folder("delivery-riders")
WIDE, HIGH = 12, 8


def clear(ride):
    """Whether each order (a column) has one nearest rider only, by more than a rounding."""
    first, second = np.sort(ride, axis=0)[:2]
    return second - first > 0.005


def evening(seed, riders, orders, market, homes, last):
    r = np.random.default_rng(seed)
    at = lambda count, spots, spread: np.clip(np.array(spots)[r.integers(0, len(spots), count)] + r.normal(0, spread, (count, 2)), 0.1, [WIDE - 0.1, HIGH - 0.1]).round(2)
    near = r.random(riders) < 0.6
    rider = np.where(near[:, None], at(riders, [market], 0.55), (r.random((riders, 2)) * [WIDE - 1, HIGH - 1] + 0.5).round(2)).round(2)
    if last is not None:
        rider[-1] = last
    hours = r.choice([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5], riders)
    done = np.maximum((hours * r.normal(2.3, 0.6, riders)).round(), 1).astype(int)
    rating = np.clip(r.normal(4.35, 0.28, riders), 3.4, 5).round(1)
    order = np.empty((0, 2))
    while len(order) < orders:
        spots = np.where((r.random(1) < 0.3), at(1, [market], 0.9), at(1, homes, 1.0))
        ride = np.abs(rider[:, None, :] - spots).sum(axis=2)
        if clear(ride).all() and (np.abs(ride - 2) > 0.005).all() and (last is None or ride.argmin() < riders - 1):
            order = np.vstack([order, spots])
    bill = (r.gamma(4, 75, orders) + 80).round(-1).astype(int)
    return (
        [(f"R{i + 1:02d}", f"{x:.2f}", f"{y:.2f}", h, n, q) for i, ((x, y), h, n, q) in enumerate(zip(rider, hours, done, rating))],
        [(f"D{i + 1:03d}", f"{x:.2f}", f"{y:.2f}", b) for i, ((x, y), b) in enumerate(zip(order, bill))],
    )


if __name__ == "__main__":
    homes = [(2.2, 6.2), (9.6, 2.0), (10.2, 6.4), (2.6, 1.8), (6.4, 6.6)]
    first = evening(5, 40, 180, (5.4, 3.6), homes, None)
    second = evening(31, 34, 150, (6.8, 4.4), homes[:4], (6.1, 0.3))
    for before, (riders, orders) in (("", first), ("other-", second)):
        write(OUT / f"{before}riders.csv", ["rider_id", "x_km", "y_km", "hours", "done", "rating"], riders)
        write(OUT / f"{before}orders.csv", ["order_id", "x_km", "y_km", "bill"], orders)
        print(f"{before}riders.csv", len(riders), "rows,", f"{before}orders.csv", len(orders), "rows")
