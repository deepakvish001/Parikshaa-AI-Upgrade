## The idea

The rows live inside one document, so the way to a field must also say **which row**. There are three signs for that:

| Way | Rows it means |
|---|---|
| `rows.$.marks` | the first row that the filter found |
| `rows.$[].shown` | every row |
| `rows.$[near].marks` | every row that fits the rule named `near` in `arrayFilters` |

[[code-tabs]]

## One, all, some

**One.** The filter asks for the paper *and* for `"rows.roll": roll`. The database remembers the place where it found the roll number, and `$` stands for that place. With no such roll there is no match, and nothing is written.

**All.** `$[]` needs no condition. The absent student's row gets `shown: true` too.

**Some.** `near` is a name we chose. Its rule stands in `arrayFilters`: marks of at least `from` and less than `to`. A row without `marks` does not fit the rule, so an absent student stays without marks.

## Found or changed

`matchedCount` says how many documents the filter found. `modifiedCount` says how many are now different. If a teacher sends the marks that are there already, the first is 1 and the second is 0. "Is there such a student?" is a question for the first.

## Common mistakes

- **`$` for everybody.** It is always one row, the first that fits. The other students get nothing.
- **`$max` with `$[]` for the grace marks.** It lifts everybody who has less than `to`, also those far below `from`, and it makes a `marks` field for the absent.
- **Only `$gte: from` in the rule.** Then the best students are pulled down to `to`.
- **Read the paper, change a row, write all rows back.** Two teachers do it at the same moment, and one correction is lost.
- **`modifiedCount` for the 404.** The same marks once more, and the student "is not there".
