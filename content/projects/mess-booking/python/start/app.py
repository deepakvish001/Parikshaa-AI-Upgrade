# This file is yours, and so are the files you add. server.py calls handle() for every request.
# Here for you: the modules db, clock (clock.now()) and register (register.diet_of(student)).


def handle(method, path, body):
    """`path` is like "/meals/tue-lunch", `body` is the JSON that came, or {}. Returns the status and the answer."""
    if (method, path) == ("POST", "/meals"):
        return 201, body
    return 501, {"error": "not_written_yet"}
