# This file is yours, and so are the files you add. server.py calls handle() for every request.
import re

import comments

STATUS = {"empty_text": 400, "no_such_comment": 404, "is_deleted": 410, "not_yours": 403}

ROUTES = [
    (r"POST /notices/([\w-]+)/comments", 201, lambda query, body, notice: comments.add(notice, body["student"], body["text"], body.get("parent"))),
    (r"GET /notices/([\w-]+)/comments", 200, lambda query, body, notice: comments.top_of(notice, **query)),
    (r"GET /comments/(\d+)/replies", 200, lambda query, body, id: comments.replies_of(int(id), **query)),
    (r"DELETE /comments/(\d+)", 200, lambda query, body, id: comments.remove(int(id), query["student"])),
    (r"PUT /comments/(\d+)/likes/(\w+)", 200, lambda query, body, id, student: comments.set_like(int(id), student, True)),
    (r"DELETE /comments/(\d+)/likes/(\w+)", 200, lambda query, body, id, student: comments.set_like(int(id), student, False)),
]


def handle(method, path, query, body):
    """`path` is like "/comments/7/replies", `query` is {"after": "…"} or {}, `body` is the JSON that came, or {}. Returns the status and the answer."""
    for pattern, right, work in ROUTES:
        if found := re.fullmatch(pattern, f"{method} {path}"):
            try:
                return right, work(query, body, *found.groups())
            except comments.Refused as refused:
                return STATUS[refused.word], {"error": refused.word}
    return 404, {"error": "no_such_page"}
