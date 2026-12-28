## The idea

The rule is not "a teacher once". It is "a teacher once **in this period of this day**". So the unique index stands on three fields together: `day`, `period` and `teacher`. Two documents clash only when all three are equal. A room and a class have the same kind of rule, and each rule needs its own index: three rules, three indexes.

[[code-tabs]]

## What is busy?

The error has `code` 11000, and its `keyPattern` is the key of the index that refused, such as `{ day: 1, period: 1, teacher: 1 }`. `day` and `period` stand in all three, so they say nothing. The third field is the answer.

If the teacher and the room are both busy, the database stops at the first index that refuses and names only that one.

## A change can break a rule too

A unique index watches every write, not only the inserts. When `updateOne` would move an entry into a busy period, it throws the same error 11000, and the document stays exactly as it was. So `add` and `move` need the same handling, and one small function around both is enough.

## Common mistakes

- **One index over all five fields.** It refuses only an exact copy of an entry. Another class with the same teacher is a different document, so it gets in.
- **An index without the `day`.** A teacher who has period 2 on Monday could then never teach in period 2 on Tuesday.
- **The first key of `keyPattern`.** Here that is `day`, and "the day is busy" helps nobody.
- **Catching the error in `add` only.** The database still protects the timetable, but the person who moves an entry sees a `500`.
