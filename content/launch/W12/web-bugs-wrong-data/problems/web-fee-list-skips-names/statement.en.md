> **From: Nasreen Baig, accounts, Sharma Classes**
>
> On Saturday I went through the whole fee list to phone the parents, page by page with **Next**. The line on top says 24 students. I counted 22 names. Imran Qureshi is the last on page 1, Jatin Mehra the first on page 2, and Ishita Bose, who should stand between them and owes us ₹10,200, is on no page. When I search "ish" she is there.
>
> The other thing: I type "ra", tick **Fees due**, and want Rahul Verma and Ravi Shankar. I get all eight who owe something, Zoya Mirza too, as if I had typed nothing. The search alone is right and the tick alone is right.

**Find out why and repair it.**

How it should work: `GET /api/students?page=1&q=ish&due=yes` gives `200` and

```json
{"students": [{"roll": 23, "name": "Ishita Bose", "phone": "9833819607", "tuition": 9000, "books": 1200}], "page": 1, "more": false}
```

- Ten students a page, by name; two of the same name by roll number. `more` says whether a page follows.
- `q`: the name or the phone begins with it, in small or capital letters. Every sign stands for itself.
- `due=yes`: only students who owe tuition or books.
- With both, a student must fit both. Each of the three may be left out; `page` is then 1.
- A page after the last is `200` with an empty list. A `page` that is not a whole number from 1: `400` and `{"error": "..."}`.
- `GET /api/students/summary` gives `{"students": 24, "owing": 8, "rupees": 37250}`.

The server listens on `process.env.PORT`, the database is at `process.env.MONGO_URL`, and there are `express` and `mongodb`.
