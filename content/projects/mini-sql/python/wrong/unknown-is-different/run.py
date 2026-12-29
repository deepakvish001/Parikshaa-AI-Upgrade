# One of the two files you change: it answers a query that parse.py has read.
import operator

from errors import QueryError

SIGNS = {"=": operator.eq, "!=": operator.ne, "<": operator.lt, ">": operator.gt}


# NULL is "we do not know": no comparison with it holds, not even that it is different.
def holds(cond, row):
    if cond["join"]:
        return cond["join"](holds(c, row) for c in cond["of"])
    value = row[cond["column"].word]
    if value is None or cond["value"] is None:
        return cond["sign"] == "!=" and value != cond["value"]
    return SIGNS[cond["sign"]](value, cond["value"])


def wrong(error, token):
    raise QueryError(error, token.at, token.word)


def type_of(token, columns):
    return columns.get(token.word) or wrong("no_such_column", token)


def check_item(item, columns, group, together):
    fn, token = item["fn"], item["token"]
    if token.word == "*":
        if fn is None and together:
            wrong("not_grouped", token)
        return
    if type_of(token, columns) != "number" and fn == "SUM":
        wrong("wrong_type", token)
    if fn is None and together and (group is None or token.word != group.word):
        wrong("not_grouped", token)


def check_cond(cond, columns):
    if cond["join"]:
        for inside in cond["of"]:
            check_cond(inside, columns)
    elif type_of(cond["column"], columns) != cond["token"].kind and cond["value"] is not None:
        wrong("wrong_type", cond["token"])


# Looks at every name from left to right, so the first mistake in the text is the one that is told.
def check(query, columns, together):
    for item in query["items"]:
        check_item(item, columns, query["group"], together)
    if query["where"]:
        check_cond(query["where"], columns)
    if query["group"]:
        type_of(query["group"], columns)
    if query["order"]:
        check_item(query["order"]["item"], columns, query["group"], together)


# What an item is for some rows: one row of the table, or a whole group.
def value_of(item, rows):
    fn, name = item["fn"], item["token"].word
    if fn is None:
        return rows[0][name]
    if name == "*":
        return len(rows)
    known = [row[name] for row in rows if row[name] is not None]
    if fn == "COUNT":
        return len(known)
    return sum(known) if known else None


# NULL comes before everything else.
def place(value):
    return (0, 0) if value is None else (1, value)


def run(query, tables):
    """`tables` is {"students": {"columns": {"id": "number", "name": "text", …}, "rows": [[1, "Riya", …], …]}, …}. Returns the columns and the rows."""
    items, group, order = query["items"], query["group"], query["order"]
    if query["table"].word not in tables:
        wrong("no_such_table", query["table"])
    columns, rows = tables[query["table"].word].values()
    together = group is not None or any(item["fn"] for item in [*items, *([order["item"]] if order else [])])
    check(query, columns, together)
    found = [row for row in (dict(zip(columns, values)) for values in rows) if query["where"] is None or holds(query["where"], row)]
    # From here on every line of the answer comes from a list of rows, whether there are groups or not.
    lines = [found] if together else [[row] for row in found]
    if group:
        groups = {}
        for row in found:
            groups.setdefault(row[group.word], []).append(row)
        lines = list(groups.values())
    # The sort keeps equals in the order they had, also with `reverse`.
    if order:
        lines.sort(key=lambda line: place(value_of(order["item"], line)), reverse=order["down"])
    if items[0]["fn"] is None and items[0]["token"].word == "*":
        return list(columns), [list(line[0].values()) for line in lines[: query["limit"]]]
    names = [f"{item['fn']}({item['token'].word})" if item["fn"] else item["token"].word for item in items]
    return names, [[value_of(item, line) for item in items] for line in lines[: query["limit"]]]
