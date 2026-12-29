Students write comments under the notices of a hostel, answer each other and press like.

The server reads each request and hands it to `{{handle}}` in `{{main}}`. **You change `{{main}}`, and may add files of your own.** Which tables you make is up to you.

## What it must do

| Request | Right answer | Refused |
|---|---|---|
| `POST /notices/:notice/comments` with `student`, `text`, and `parent` for a reply | `201`, the comment | `400` `empty_text`, `404` `no_such_comment`, `410` `is_deleted` |
| `GET /notices/:notice/comments` | `200`, `count`, `comments`, `next` | |
| `GET /comments/:id/replies` | `200`, `comments`, `next` | `404` `no_such_comment` |
| `DELETE /comments/:id?student=riya` | `200`, the comment | `404` `no_such_comment`, `410` `is_deleted`, `403` `not_yours` |
| `PUT` or `DELETE /comments/:id/likes/:student` | `200`, `likes` | `404` `no_such_comment`, `410` `is_deleted` |

A refusal is `error` with its word. If several fit, say the one that stands first here.

A comment is `id`, `student`, `text`, `likes`, `replies`, `deleted`. The `id` is yours to make: a number, or a text of letters and digits.

## Rules

1. A `text` of spaces alone is empty. A `parent` stands under the same notice, or it is `no_such_comment`.
2. A notice lists the comments that are not replies. With `sort` as `new`, or without it, the newest comes first. With `liked` the most liked comes first, and of equals the newest. Replies are the direct ones, oldest first.
3. A page has `size` comments, 10 without it. `next` is a text, or `null` when nothing follows. With `after` set to it comes the next page. Use only letters, digits, `.`, `-` and `_` in it.
4. Between two pages people write, like and delete. Going on with `next`, nobody sees a comment twice, and nobody misses one, as long as its own likes have not changed.
5. A deleted comment stays in its place with its likes and replies. `deleted` is `true`, `student` and `text` are `null`.
6. A student likes a comment once. A second `PUT`, or a `DELETE` without a like, changes nothing.
7. `replies` counts all comments below, at every depth. `count` counts all under the notice. Deleted ones do not count.
8. Reading a page takes at most 4 queries, and they give at most `size` + 10 rows, however long the thread is.
9. All this holds when many requests come in one moment, and after a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{run}}`, `{{all}}` | One statement that writes, and says how many rows it changed. One query. Each takes a moment |
| `{{whole}}` | Several of them in one go: nothing of others comes between, and all is written or nothing |
