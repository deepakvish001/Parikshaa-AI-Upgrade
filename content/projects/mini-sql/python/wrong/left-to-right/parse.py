# One of the two files you change: it reads the text of a query. What it returns is between you and run.py.
# First the text becomes tokens, each with its place. Then there is one method for each line of the grammar.
import re
from typing import NamedTuple

from errors import QueryError

KEYWORDS = {"SELECT", "FROM", "WHERE", "AND", "OR", "GROUP", "BY", "ORDER", "ASC", "DESC", "LIMIT", "COUNT", "SUM", "NULL"}
# A quote that finds no end is `open`, a sign nobody knows is `strange`. The grammar meets them when it gets there.
TOKEN = re.compile(r"[ \t\r\n]+|(?P<number>-?\d+(?:\.\d+)?)|(?P<text>'(?:[^']|'')*')|(?P<word>[A-Za-z_]\w*)|(?P<sign>!=|[=<>(),*])|(?P<open>')|(?P<strange>.)", re.ASCII | re.DOTALL)


class Token(NamedTuple):
    kind: str
    word: str
    at: int


def tokens_of(sql):
    found = [Token(m.lastgroup, m[0], m.start() + 1) for m in TOKEN.finditer(sql) if m.lastgroup]
    found = [t._replace(kind="keyword") if t.kind == "word" and t.word.upper() in KEYWORDS else t for t in found]
    return [*found, Token("end", "", len(sql) + 1)]


class Reader:
    def __init__(self, sql):
        self.tokens = tokens_of(sql)
        self.i = 0

    @property
    def next(self):
        return self.tokens[self.i]

    def fail(self):
        raise QueryError("open_text" if self.next.kind == "open" else "unexpected", self.next.at, self.next.word)

    # Goes past the next token if it is one of these keywords or signs, and says which.
    def skip(self, *wanted):
        if self.next.kind not in ("keyword", "sign") or self.next.word.upper() not in wanted:
            return None
        self.i += 1
        return self.tokens[self.i - 1].word.upper()

    def need(self, *wanted):
        return self.skip(*wanted) or self.fail()

    # The next token, which must be one of these kinds.
    def take(self, *kinds):
        if self.next.kind not in kinds:
            self.fail()
        self.i += 1
        return self.tokens[self.i - 1]

    def several(self, separator, read):
        found = [read()]
        while self.skip(separator):
            found.append(read())
        return found

    def query(self):
        self.need("SELECT")
        star = self.next
        items = [{"fn": None, "token": star}] if self.skip("*") else self.several(",", self.item)
        self.need("FROM")
        query = {"items": items, "table": self.take("word"), "where": None, "group": None, "order": None, "limit": None}
        if self.skip("WHERE"):
            query["where"] = self.either()
        if self.skip("GROUP") and self.need("BY"):
            query["group"] = self.take("word")
        if self.skip("ORDER") and self.need("BY"):
            query["order"] = {"item": self.item(), "down": self.skip("ASC", "DESC") == "DESC"}
        if self.skip("LIMIT"):
            if not self.next.word.isdigit():
                self.fail()
            query["limit"] = int(self.take("number").word)
        self.take("end")
        return query

    def item(self):
        fn = self.skip("COUNT", "SUM")
        if fn is None:
            return {"fn": None, "token": self.take("word")}
        self.need("(")
        star = self.next
        token = star if fn == "COUNT" and self.skip("*") else self.take("word")
        self.need(")")
        return {"fn": fn, "token": token}

    # OR stands over AND, so it is read first: each of its sides is a whole list of ANDs.
    def either(self):
        left = self.test()
        while join := self.skip("AND", "OR"):
            left = {"join": all if join == "AND" else any, "of": [left, self.test()]}
        return left

    def test(self):
        if self.skip("("):
            inside = self.either()
            self.need(")")
            return inside
        return {"join": None, "column": self.take("word"), "sign": self.need("=", "!=", "<", ">"), **self.value()}

    def value(self):
        token = self.next
        if self.skip("NULL"):
            return {"token": token, "value": None}
        self.take("number", "text")
        return {"token": token, "value": float(token.word) if token.kind == "number" else token.word[1:-1].replace("''", "'")}


def parse(sql):
    return Reader(sql).query()
