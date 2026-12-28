## The idea

An index is a second, sorted list that the database keeps true at **each write**. Nine indexes mean that one new job is written into nine lists besides the job itself. So an index must earn its place, and there are two ways to fail: nobody asks for it, or another one does its work.

## Why the start of an index is enough

`{phone: 1, takenOn: -1}` is sorted by phone first. All entries of one phone stand together, just as in `{phone: 1}`. So the longer one answers every question of the shorter one. It does not work the other way, nor from the middle: `{promised: 1}` is not the start of `{status: 1, promised: 1}`.

**Directions.** MongoDB can walk an index forwards or backwards, so an index equals itself with every direction turned. For one field this means that the direction does not matter at all. For two, `{brand: 1, takenOn: 1}` cannot give brands up and dates down.

## Step by step

1. **Put the special ones aside.** A unique index is a rule, not only a help for reading. A TTL index deletes old documents, and that work is not counted in `ops`. A sparse or partial one leaves documents out, so it can never replace a full one.
2. **Take out the unused.** `now - since` of two dates gives milliseconds.
3. **Compare what is left**, and only that. If `{day: 1, till: 1}` goes as unused, it must not take `{day: 1}` with it.
4. **Two that cover each other:** the place in the list decides, so that one stays.

## At work

Our rules are careful, not perfect. `$indexStats` counts on one server only: in a replica set ask each member, as reports may run on another. An index that a yearly report needs has a count of 0 in March. Indexes with different `collation` do not replace each other either. So first **hide** the index with `hideIndex`: queries stop using it, but it is kept up to date and can come back at once. Drop it after a quiet week or two.

## Common mistakes

- **Trusting a zero** a few days after a restart.
- **`if (index.expireAfterSeconds)`**: 0 is a real and common value.
- **Comparing sets of fields** where the order is the whole point.

## The whole solution

[[code-tabs]]
