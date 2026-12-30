# Which state may follow which. It is finished: the courier's office decided it.

FIRST = "booked"

NEXT = {
    "booked": ["picked_up", "cancelled"],
    "picked_up": ["at_hub"],
    "at_hub": ["at_hub", "out_for_delivery"],
    "out_for_delivery": ["delivered", "not_home"],
    "not_home": ["out_for_delivery", "returned"],
    "delivered": ["returned"],
    "returned": [],
    "cancelled": [],
}
