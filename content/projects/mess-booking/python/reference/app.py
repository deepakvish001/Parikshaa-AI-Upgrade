# This file is yours, and so are the files you add. server.py calls handle() for every request.
import re

import meals

STATUS = {"no_such_meal": 404, "no_such_student": 404, "no_such_booking": 404, "bad_guests": 400, "already_booked": 409, "meal_exists": 409, "too_late": 410}

ROUTES = [
    (r"POST /meals", 201, lambda body: meals.add_meal(**body)),
    (r"GET /meals/([\w-]+)", 200, lambda body, meal: meals.meal_of(meal)),
    (r"GET /meals/([\w-]+)/cook", 200, lambda body, meal: meals.for_cook(meal)),
    (r"POST /meals/([\w-]+)/bookings", 201, lambda body, meal: meals.book(meal, body["student"], body.get("guests", 0))),
    (r"DELETE /meals/([\w-]+)/bookings/(\w+)", 200, lambda body, meal, student: meals.cancel(meal, student)),
]


def handle(method, path, body):
    """`path` is like "/meals/tue-lunch", `body` is the JSON that came, or {}. Returns the status and the answer."""
    for pattern, right, work in ROUTES:
        if found := re.fullmatch(pattern, f"{method} {path}"):
            try:
                return right, work(body, *found.groups())
            except meals.Refused as refused:
                return STATUS[refused.word], {"error": refused.word}
    return 404, {"error": "no_such_page"}
