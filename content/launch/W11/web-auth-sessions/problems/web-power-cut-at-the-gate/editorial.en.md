## The idea

A session id opens an account without a password. So a file full of ids is as dangerous as a file full of passwords, and it gets copied in the same ways: a backup, a repair, a mistake in a query.

The cure is the same too. The server does not need to know the id. It only has to see whether the **same one** comes again, and a hash is enough for that. The browser holds the id, the file holds its hash, and nobody can walk from the hash back to the id.

## Step by step

**1. One helper for the hash.** All three functions use it, so they can never differ:

```js
const hashOf = (id) => createHash("sha256").update(typeof id === "string" ? id : "").digest("hex");
```

The check on the kind matters. `update(undefined)` throws an error, and `cookie-parser` turns a cookie that begins with `j:` into an object. Without the check anybody can cause a `500`.

**2. `start`** makes the id, saves the hash and gives the id away. After this line the server no longer knows it.

**3. `find`** makes the hash of what came and looks for that. If a thief sends the hash from the file, its own hash is looked for, and no row has it.

**4. `end`** must change the file. If only the memory changes, the next power cut logs the person in again.

## Why a fast hash is right here

For passwords SHA-256 is wrong, because people choose passwords that can be guessed, and a fast hash lets a thief try millions. Our id is 32 random bytes. There is nothing to guess, so no salt and no slow hash is needed, and `find` runs at every request.

## Common mistakes

- **Keeping the id beside the hash**, "to look things up". Then the hash protects nobody.
- **`row.idHash === id` as a second way in**, left from an older version.
- **Logging the id.** The log is one more file that people copy.

At work the rows lie in a database or in Redis, so that several servers share them, and `express-session` takes such a store. A database also saves one row at a time, and is not left half written when the power goes. A real server uses `startedAt` to end old sessions, also those that were in the file during the cut.

## The whole solution

[[code-tabs]]
