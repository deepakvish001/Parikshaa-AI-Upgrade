# The comments of all notices, in one table: each knows its parent, and how many likes and replies it has. These two
# numbers could be counted at every read. They are kept, because comments are read a hundred times for each write.
import db

db.run("""CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT, notice TEXT NOT NULL, parent INTEGER REFERENCES comments, student TEXT NOT NULL, text TEXT NOT NULL,
  likes INTEGER NOT NULL DEFAULT 0, replies INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0)""")
db.run("CREATE INDEX IF NOT EXISTS newest ON comments (notice, parent, id)")
db.run("CREATE INDEX IF NOT EXISTS most_liked ON comments (notice, parent, likes, id)")
db.run("CREATE TABLE IF NOT EXISTS likes (comment INTEGER NOT NULL REFERENCES comments, student TEXT NOT NULL, PRIMARY KEY (comment, student))")


class Refused(Exception):
    def __init__(self, word):
        super().__init__(word)
        self.word = word


def shown(comment):
    deleted = comment["deleted"] == 1
    said = {"student": None, "text": None} if deleted else {"student": comment["student"], "text": comment["text"]}
    return {"id": comment["id"], **said, "likes": comment["likes"], "replies": comment["replies"], "deleted": deleted}


def find(tx, id):
    rows = tx.all("SELECT * FROM comments WHERE id = ?", id)
    if not rows:
        raise Refused("no_such_comment")
    return rows[0]


def find_alive(tx, id):
    comment = find(tx, id)
    if comment["deleted"]:
        raise Refused("is_deleted")
    return comment


# A comment counts for everybody above it, up to the notice.
def count_above(tx, parent, by):
    tx.run("WITH RECURSIVE above (id) AS (SELECT ? UNION ALL SELECT c.parent FROM comments c JOIN above USING (id)) UPDATE comments SET replies = replies + ? WHERE id IN above", parent, by)


def add(notice, student, text, parent):
    if not text.strip():
        raise Refused("empty_text")
    with db.whole() as tx:
        if parent is not None:
            if find(tx, parent)["notice"] != notice:
                raise Refused("no_such_comment")
            find_alive(tx, parent)
        tx.run("INSERT INTO comments (notice, parent, student, text) VALUES (?, ?, ?, ?)", notice, parent, student, text)
        count_above(tx, parent, 1)
        return shown(tx.all("SELECT * FROM comments WHERE id = last_insert_rowid()")[0])


# A deleted comment keeps its place, so what hangs below it does too.
def remove(id, student):
    with db.whole() as tx:
        comment = find_alive(tx, id)
        if comment["student"] != student:
            raise Refused("not_yours")
        tx.run("UPDATE comments SET deleted = 1, student = '', text = '' WHERE id = ?", id)
        count_above(tx, comment["parent"], -1)
        return shown(find(tx, id))


def set_like(id, student, liked):
    with db.whole() as tx:
        find_alive(tx, id)
        # Only a row that was really added or taken away changes the number.
        if liked:
            by = tx.run("INSERT OR IGNORE INTO likes (comment, student) VALUES (?, ?)", id, student)
        else:
            by = -tx.run("DELETE FROM likes WHERE comment = ? AND student = ?", id, student)
        tx.run("UPDATE comments SET likes = likes + ? WHERE id = ?", by, id)
        return {"likes": find(tx, id)["likes"]}


# A page begins after a place in the order. The cursor holds that place itself, not the comment that stood there.
ORDERS = {
    "new": {"after": "id < ?", "by": "id DESC", "place": ["id"]},
    "liked": {"after": "(likes, id) < (?, ?)", "by": "likes DESC, id DESC", "place": ["likes", "id"]},
    "old": {"after": "id > ?", "by": "id", "place": ["id"]},
}


def page(where, value, order, size, after):
    place = [int(part) for part in after.split(".")] if after else []
    if len(place) == 2:
        place[0] = db.all("SELECT likes FROM comments WHERE id = ?", place[1])[0]["likes"]
    onward = f"AND {order['after']}" if after else ""
    # One more than asked for tells if there is a next page.
    rows = db.all(f"SELECT * FROM comments WHERE {where} {onward} ORDER BY {order['by']} LIMIT ?", value, *place, int(size) + 1)
    comments = rows[: int(size)]
    end = ".".join(str(comments[-1][name]) for name in order["place"]) if len(rows) > len(comments) else None
    return {"comments": [shown(c) for c in comments], "next": end}


def top_of(notice, sort="new", size="10", after=None):
    count = db.all("SELECT count(*) AS count FROM comments WHERE notice = ? AND deleted = 0", notice)[0]["count"]
    return {"count": count, **page("notice = ? AND parent IS NULL", notice, ORDERS[sort], size, after)}


def replies_of(id, size="10", after=None):
    find(db, id)
    return page("parent = ?", id, ORDERS["old"], size, after)
