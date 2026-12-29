Results of a college. Students read their own, teachers fill in theirs, and the office decides when a result comes out.

The code that decides who gets what is `{{main}}`, and it decides far too little. **You change `{{main}}` and nothing else.** The server has already found out who is asking: `who` has an `id`, a `role`, and for a teacher the `subjects`.

## A result

`id`, `student`, `subject`, `marks`, `published` (is it out?), and `note`, which teachers write for each other.

## Who may do what

| | Sees | Is shown | May change |
|---|---|---|---|
| Student | Their own results that are published | `id`, `student`, `subject`, `marks` | Nothing |
| Teacher | Every result in their own subjects, published or not | All six fields | `marks` and `note` |
| Office | Every result | All six fields | `published` |

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `GET /results` | `200`, `results`, and `total`: how many are in `results` | |
| `GET /results?student=riya&subject=maths` | The same, with only those. One of the two may stand alone | |
| `GET /results/:id` | `200`, the result | `404` `no_such_result` |
| `PATCH /results/:id` with the new fields | `200`, the result as it is now | `404` `no_such_result`, `403` `not_allowed` |

Without a key the server itself answers `401`.

## Rules

1. A result that somebody may not see is, for them, **not there**. The answer is `404` with `no_such_result`, exactly as for an id that nobody has, whether they read it or try to change it.
2. This holds for every way to a result. A filter only makes a list shorter: it never shows more.
3. `403` is for a result that somebody may see and may not change like this.
4. If the body holds even one field that this person may not change, or no field at all, the whole change is refused and nothing is changed.
5. Results stay in the order they are kept in.

## What you are given

| Call | What it does |
|---|---|
| `{{all}}` | Every result there is |
| `{{one}}` | One result, or nothing |
| `{{change}}` | Lays the fields over a result, whatever they are, and returns it |

These three check nothing. There are 7 results: read them in the data file to try things out.
