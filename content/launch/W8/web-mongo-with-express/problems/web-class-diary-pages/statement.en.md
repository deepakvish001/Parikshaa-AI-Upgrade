Teachers write the day's work in the class diary, and parents read it on the phone. The page now sends hundreds of entries at a time. It should send a few, and more when the parent scrolls down.

**In `diary.js`, finish `diaryPage(diary, req, res)`.** It answers `GET /diary?cls=7B&subject=Maths&limit=2&after=…`, and every part after the `?` may be left out:

| Part | Meaning |
|---|---|
| `cls`, `subject` | only entries with exactly this class, this subject |
| `limit` | how many at most: a whole number from 1 to 20; without it, 10 |
| `after` | the page goes on after the entry with this id |

The answer is `200` with the newest entry first, which means the greatest `_id` first:

```json
{"items": [{"id": "665000000000000000000005", "cls": "7B",
            "subject": "Maths", "text": "Sums 4 to 9 on page 31"}],
 "next": "665000000000000000000005"}
```

- `next` is the id of the last entry on this page if more entries follow, else `null`. The app sends it back as `after`, with the same `cls` and `subject`.
- While a parent is reading, teachers write new entries. On the next page no entry may come twice or be left out.
- Nothing fits: `items` is `[]` and `next` is `null`.
- Any other part, such as `from=sms`, changes nothing.
- `400` and `{"error": "…"}`, in your own words: another `limit`, an `after` that cannot be an id, or one of these four parts given twice (`?cls=7B&cls=8A`).

`POST /diary` is ready in `server.js`.
