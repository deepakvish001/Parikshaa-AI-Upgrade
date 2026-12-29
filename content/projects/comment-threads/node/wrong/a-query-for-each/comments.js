// The comments of all notices, in one table: each knows its parent, and how many likes and replies it has. These two
// numbers could be counted at every read. They are kept, because comments are read a hundred times for each write.
import { db } from "./db.js";

export async function open() {
  await db.run(`CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT, notice TEXT NOT NULL, parent INTEGER REFERENCES comments, student TEXT NOT NULL, text TEXT NOT NULL,
    likes INTEGER NOT NULL DEFAULT 0, replies INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0)`);
  await db.run("CREATE INDEX IF NOT EXISTS newest ON comments (notice, parent, id)");
  await db.run("CREATE INDEX IF NOT EXISTS most_liked ON comments (notice, parent, likes, id)");
  await db.run("CREATE TABLE IF NOT EXISTS likes (comment INTEGER NOT NULL REFERENCES comments, student TEXT NOT NULL, PRIMARY KEY (comment, student))");
}

const shown = ({ id, student, text, likes, replies, deleted }) =>
  deleted === 1 ? { id, student: null, text: null, likes, replies, deleted: true } : { id, student, text, likes, replies, deleted: false };

// The word that refuses work on this comment, or nothing.
function refusal(comment) {
  if (comment === undefined) return { error: "no_such_comment" };
  if (comment.deleted === 1) return { error: "is_deleted" };
}

const find = (tx, id) => tx.all("SELECT * FROM comments WHERE id = ?", id)[0];

// A comment counts for everybody above it, up to the notice.
const countAbove = (tx, parent, by) =>
  tx.run("WITH RECURSIVE above (id) AS (SELECT ? UNION ALL SELECT c.parent FROM comments c JOIN above USING (id)) UPDATE comments SET replies = replies + ? WHERE id IN above", parent, by);

export async function add(notice, { student, text, parent = null }) {
  if (text.trim() === "") return { error: "empty_text" };
  return db.whole((tx) => {
    if (parent !== null) {
      const above = find(tx, parent);
      const refused = refusal(above?.notice === notice ? above : undefined);
      if (refused) return refused;
    }
    tx.run("INSERT INTO comments (notice, parent, student, text) VALUES (?, ?, ?, ?)", notice, parent, student, text);
    countAbove(tx, parent, 1);
    return shown(tx.all("SELECT * FROM comments WHERE id = last_insert_rowid()")[0]);
  });
}

// A deleted comment keeps its place, so what hangs below it does too.
export const remove = (id, student) =>
  db.whole((tx) => {
    const comment = find(tx, id);
    const refused = refusal(comment) ?? (comment.student === student ? undefined : { error: "not_yours" });
    if (refused) return refused;
    tx.run("UPDATE comments SET deleted = 1, student = '', text = '' WHERE id = ?", id);
    countAbove(tx, comment.parent, -1);
    return shown(find(tx, id));
  });

export const setLike = (id, student, liked) =>
  db.whole((tx) => {
    const refused = refusal(find(tx, id));
    if (refused) return refused;
    // Only a row that was really added or taken away changes the number.
    const by = liked ? tx.run("INSERT OR IGNORE INTO likes (comment, student) VALUES (?, ?)", id, student) : -tx.run("DELETE FROM likes WHERE comment = ? AND student = ?", id, student);
    tx.run("UPDATE comments SET likes = likes + ? WHERE id = ?", by, id);
    return { likes: find(tx, id).likes };
  });

// A page begins after a place in the order. The cursor holds that place itself, not the comment that stood there.
const ORDERS = {
  new: { after: "id < ?", by: "id DESC", place: (c) => [c.id] },
  liked: { after: "(likes, id) < (?, ?)", by: "likes DESC, id DESC", place: (c) => [c.likes, c.id] },
  old: { after: "id > ?", by: "id", place: (c) => [c.id] },
};

async function page(where, values, order, { size = "10", after }) {
  const place = after === undefined ? [] : after.split(".").map(Number);
  // One more than asked for tells if there is a next page.
  const rows = await db.all(`SELECT * FROM comments WHERE ${where} ${after === undefined ? "" : `AND ${order.after}`} ORDER BY ${order.by} LIMIT ?`, ...values, ...place, Number(size) + 1);
  const comments = rows.slice(0, Number(size));
  for (const c of comments) [c.replies] = (await db.all("SELECT replies FROM comments WHERE id = ?", c.id)).map((r) => r.replies);
  return { comments: comments.map(shown), next: rows.length > comments.length ? order.place(comments.at(-1)).join(".") : null };
}

export async function topOf(notice, query) {
  const [{ count }] = await db.all("SELECT count(*) AS count FROM comments WHERE notice = ? AND deleted = 0", notice);
  return { count, ...(await page("notice = ? AND parent IS NULL", [notice], ORDERS[query.sort ?? "new"], query)) };
}

export async function repliesOf(id, query) {
  const comments = await db.all("SELECT id FROM comments WHERE id = ?", id);
  return comments.length === 0 ? { error: "no_such_comment" } : page("parent = ?", [id], ORDERS.old, query);
}
