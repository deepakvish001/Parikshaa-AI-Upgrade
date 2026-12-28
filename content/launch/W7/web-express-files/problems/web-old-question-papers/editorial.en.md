## The idea

Do not judge the **name**, judge the **place it leads to**. There are many ways to write a way out: `../`, `..%2f`, a whole path. There is only one question: after everything is worked out, is the file still inside our folder?

## Step by step

**1. Work out the place.** `path.resolve` follows every `..` and gives one clean path. If the name begins with `/`, it throws `root` away and starts from the disk's top, so such a name lands outside and is caught by the same test:

```js
const file = path.resolve(root, name);
```

**2. Compare with the separator.** `root` ends in `papers`, and `papers-locked` begins with the same letters. So the test is

```js
file.startsWith(root + path.sep)
```

Now the path must go on with `/` right after `papers`.

**3. The zero byte.** No file name can hold one, and Node throws an error for it before it looks at the disk. Refuse it first, or the caller gets a 500 for his own bad input.

**4. Then read, and see what happens.** Asking first whether the file exists is a second look at the disk, and the file may go between the two. Read it, and turn the errors that mean "nothing there" into 404: `ENOENT` (no file), `EISDIR` (a folder), `ENOTDIR` (a file used as a folder), `ENAMETOOLONG`. Any other error is our own trouble and stays a 500.

## Common mistakes

- **`startsWith(root)` without the separator.** Every simple test passes, and the locked papers are open.
- **Refusing any name with `..` in it.** It is safe, but `maths..final.txt` is an honest file.
- **Decoding once more.** Express has done it. A second `decodeURIComponent` after the test turns `%2e%2e%2f` back into `../`, and it throws on a name with a plain `%`.
- **Removing `../` from the name.** `....//` becomes `../` when the middle is cut out.

At work, `res.sendFile(name, { root })` does the same test for you, with its own statuses. If callers can also put links into the folder, compare the `realpath`. Safest of all is an id that you look up in a list; take a path from the caller only when the folder itself is the list.

## The whole solution

[[code-tabs]]
