# One of the two files you change: it answers a query that parse.py has read.


def run(query, tables):
    """`tables` is {"students": {"columns": {"id": "number", "name": "text", …}, "rows": [[1, "Riya", …], …]}, …}. Returns the columns and the rows."""
    table = tables[query["table"]]
    return list(table["columns"]), table["rows"]
