# One of the two files you change: it reads the text of a query. What it returns is between you and run.py.
from errors import QueryError


def parse(sql):
    words = sql.split(" ")
    if words[0] != "SELECT":
        raise QueryError("unexpected", 1, words[0])
    return {"table": words[words.index("FROM") + 1]}
