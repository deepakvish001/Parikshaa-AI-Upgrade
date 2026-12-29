A small SQL engine over lists in memory. The tables stand in `tables.json`: `students`, `fees` and `guests`, each column with its type.

The server is written. It gives the text of a query to `{{main}}`, and what comes back to `{{runner}}`. **You change `{{main}}` and `{{runner}}`, and nothing else.**

## What it must do

| Request | Right answer | Wrong query |
|---|---|---|
| `POST /query` with `sql` | `200`, `columns`: the names, `rows`: a list of lists | `400`, `error`, `at`, `word` |

```
query  = SELECT ( * | item , item … ) FROM table
         [ WHERE cond ] [ GROUP BY column ]
         [ ORDER BY item [ ASC | DESC ] ] [ LIMIT number ]
item   = column | COUNT(*) | COUNT(column) | SUM(column)
cond   = both OR both …
both   = test AND test …
test   = column sign value | ( cond )
sign   = = | != | < | >
value  = number | 'text' | NULL
```

## Rules

1. Keywords may be in capitals or small letters. They are never names. Names are letters, digits and `_`, and must match exactly. Spaces and new lines between words do not matter.
2. A number is like `7`, `-300` or `12.5`. In a text two quotes stand for one: `'D''Souza'`. `LIMIT` takes digits alone.
3. A comparison with NULL never holds, not even `!=`. Texts are compared letter by letter, by code: `Z` comes before `a`.
4. Without `ORDER BY` rows keep the order of the table, and groups the order in which they first come. Equals keep it too, also with `DESC`. NULL is smaller than everything.
5. Rows whose group column is NULL are one group. `COUNT(column)` and `SUM` pass over NULL. A `SUM` of nothing is NULL.
6. A function without `GROUP BY` makes one row of the whole table, even when no row is left.
7. In `columns` a function stands as `COUNT(*)` or `SUM(marks)`: capitals, no spaces.

## Errors

`at` is the place where the word begins, 1 for the first letter. `word` is as it was typed. At the end of the text `word` is `""`, and `at` is one after the last letter.

| `error` | When |
|---|---|
| `unexpected` | The word does not fit the grammar |
| `open_text` | A text has no end. `word` is its first quote |
| `no_such_table`, `no_such_column` | There is no such name |
| `wrong_type` | A value of another type than its column (NULL fits all), or the `SUM` of a text column |
| `not_grouped` | With `GROUP BY` or a function: a `*` or a column that is not the grouped one |

First the grammar counts, then the table, then all the rest from left to right. Say only the first.

## What you are given

`{{fail}}` anywhere in your code makes the `400`.
