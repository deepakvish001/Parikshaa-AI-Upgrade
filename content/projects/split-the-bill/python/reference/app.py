# This file is yours, and so are the files you add. server.py calls handle() for every request.
import re

import groups
from tables import Refused

STATUS = {
    "no_such_group": 404, "no_such_member": 404, "no_such_expense": 404,
    "bad_amount": 400, "bad_split": 400,
    "group_exists": 409, "not_settled": 409, "member_left": 409,
}

ROUTES = [
    (r"POST /groups", 201, lambda body: groups.add_group(**body)),
    (r"GET /groups/(\w+)", 200, lambda body, group: groups.look(group)),
    (r"GET /groups/(\w+)/settle", 200, lambda body, group: groups.payments(group)),
    (r"DELETE /groups/(\w+)/members/(\w+)", 200, lambda body, group, member: groups.leave(group, member)),
    (r"POST /groups/(\w+)/payments", 201, lambda body, group: groups.pay(group, body)),
    (r"POST /groups/(\w+)/expenses", 201, lambda body, group: groups.spend(group, body)),
    (r"PUT /groups/(\w+)/expenses/(\d+)", 200, lambda body, group, id: groups.change(group, int(id), body)),
    (r"DELETE /groups/(\w+)/expenses/(\d+)", 200, lambda body, group, id: groups.remove(group, int(id))),
]


def handle(method, path, body):
    """`path` is like "/groups/goa/expenses", `body` is the JSON that came, or {}. Returns the status and the answer."""
    for pattern, right, work in ROUTES:
        if found := re.fullmatch(pattern, f"{method} {path}"):
            try:
                return right, work(body, *found.groups())
            except Refused as refused:
                return STATUS[refused.word], {"error": refused.word}
    return 404, {"error": "no_such_page"}
