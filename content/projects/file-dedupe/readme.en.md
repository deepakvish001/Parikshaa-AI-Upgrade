The file locker of a college. The disk keeps each content once.

The server and the disk are written. **You change `{{main}}` and nothing else.**

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `PUT /files/:student/:name`, the text as the body | `201` for a new name, `200` for one that was there: `name`, `size` | `413` `over_quota` |
| `GET /files/:student/:name` | `200`, the text as it was uploaded | `404` `no_such_file` |
| `DELETE /files/:student/:name` | `200` | `404` `no_such_file` |
| `GET /students/:student` | `200`, `student`, `used`, `quota`, `files`: each with `name`, `size` | |

The checks also use `GET /disk`: `contents` is how many contents the disk holds, `bytes` is their size together, `writes` is how often it has written.

## Rules

1. Two files are the same content when every byte is the same. The disk holds each content once, whoever uploads it and under whatever name. A content that is there is not written again.
2. A name belongs to one student. Two students may both have a `notes.txt` with different texts.
3. When a name is deleted, the others with the same content keep theirs. When the last name of a content goes, the disk is cleared of it before the answer goes out.
4. `PUT` to a name that is there replaces its text. The old content loses this name as if it had been deleted. With the same text nothing changes, and the answer is `200`.
5. `size` is in bytes, not in letters. `used` is the sum of the `size` of all names of the student, also when others, or another name, share the content.
6. After an upload `used` may be as large as `quota`, not larger. An upload that would go over is refused, and everything stays as it was. When a name is replaced, only its new size counts.
7. `files` stands in the order of `name`. A student who has nothing has `used` 0 and an empty list.
8. All this holds too when many requests come in the same moment. What was uploaded can be read when its answer has gone out. A `GET` while the same name is being replaced gives the old text or the new one.

## What you are given

| Name | What it does |
|---|---|
| `{{write}}` | Keeps bytes under a key of your choice. Slow |
| `{{remove}}` | Clears a key. Slower still: it is gone only at the end |
| `{{read}}` | The bytes at once, or `{{nothing}}` |
| `{{quota}}` | How many bytes one student may have |

While the disk works, other requests run. Nothing has to outlive a restart.
