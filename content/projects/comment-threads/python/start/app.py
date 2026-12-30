# This file is yours, and so are the files you add. server.py calls handle() for every request.
# Here for you: the module db.


def handle(method, path, query, body):
    """`path` is like "/comments/7/replies", `query` is {"after": "…"} or {}, `body` is the JSON that came, or {}. Returns the status and the answer."""
    if method == "GET":
        return 200, {"count": 0, "comments": [], "next": None}
    return 501, {"error": "not_written_yet"}
