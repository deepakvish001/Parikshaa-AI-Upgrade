## The idea

A parent is one step. For the whole way, or for everything below, you would ask again at each level. So let each shelf keep **all of its steps in one text**, its path: `"/phones/redmi/note-13/"`. The way up is written in the shelf itself, and everything under it has a path that **begins with** its path.

## Step by step

**1. Add.** The new path is the parent's path, the id and a slash. The `_id` is unique, so the database itself refuses a taken id, even when two ask at once.

**2. Read the way.** Cut the path into ids, fetch those shelves with one `$in`, and put them back into the order of the path: `$in` promises no order. The path holds ids and no names, so a new name is one small update.

**3. Read what is under.** Ask for the paths that begin with this one. The slash at the end matters: `/tv` is also the beginning of `/tv-remote`, `/tv/` is not. In a regular expression a dot means any sign, so escape it.

**4. Move.** First look: if the target's path begins with the shelf's path, the target is inside it. Then one `updateMany` with a pipeline gives each document a new beginning and keeps its own rest:

```js
{ $concat: [newPath, { $substrCP: ["$path", oldPath.length, { $strLenCP: "$path" }] }] }
```

## Which shape, when?

| Kept in the shelf | Read | Move |
|---|---|---|
| `parent` alone | a trip for each level, or one `$graphLookup`, which walks the levels in the database | one document |
| path, or a list of the ids above | one search, quick with an index on it | every document under the shelf |

Shelves are read all day and moved once a month, so the path pays. For a tree that is moved all the time, keep the parent alone. A list `["phones", "redmi"]` is as good as a path, and needs no slashes and no escaping.

**What is still open:** `updateMany` changes the documents one after another. A crash in the middle, or two moves at the same moment, can leave paths that do not fit together. `parent` stays true for each shelf, so the paths can be built again from it; a transaction closes the gap.

## Common mistakes

- **Only the moved shelf** gets a new path; all under it still point to the old place.
- **Looking one step down** for the ring, not at the whole way.
- **Names in the path**: each new name then touches the whole branch.

## The whole solution

[[code-tabs]]
