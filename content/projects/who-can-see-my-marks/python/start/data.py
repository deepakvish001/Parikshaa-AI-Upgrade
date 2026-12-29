# The results. It is finished. You always get a copy: only change() changes what is kept.
_results = {
    r["id"]: r
    for r in [
        {"id": "r1", "student": "riya", "subject": "maths", "marks": 78, "published": True, "note": "Copy checked twice"},
        {"id": "r2", "student": "riya", "subject": "physics", "marks": 64, "published": True, "note": ""},
        {"id": "r3", "student": "aman", "subject": "maths", "marks": 91, "published": True, "note": "Best in the class"},
        {"id": "r4", "student": "aman", "subject": "physics", "marks": 38, "published": False, "note": "Ask Khan about question 4"},
        {"id": "r5", "student": "zoya", "subject": "maths", "marks": 55, "published": False, "note": ""},
        {"id": "r6", "student": "riya", "subject": "statistics", "marks": 83, "published": False, "note": "Page 7 was missing"},
        {"id": "r7", "student": "zoya", "subject": "physics", "marks": 72, "published": True, "note": ""},
    ]
}


def all():
    return [dict(r) for r in _results.values()]


def one(id):
    return dict(_results[id]) if id in _results else None


def change(id, fields):
    """Lays these fields over a result. The result as it is now."""
    _results[id] = {**_results[id], **fields}
    return one(id)
