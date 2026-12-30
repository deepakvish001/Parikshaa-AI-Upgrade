# This file is yours, and so are the files you add. server.py calls handle() for every request.
# Here for you: the module db.


def handle(method, path, body):
    """`path` is like "/groups/goa/expenses", `body` is the JSON that came, or {}. Returns the status and the answer."""
    if (method, path) == ("POST", "/groups"):
        return 201, body
    return 501, {"error": "not_written_yet"}
