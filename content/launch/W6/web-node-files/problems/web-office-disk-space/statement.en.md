The disk of the office computer in Sarayu hostel is nearly full. Tenzin wants to know which folder fills it. **Write `spaceOf(folder)` in `space.js`.** The read-only `office.js` lays the folder `shared` anew from `disk.json` at each run, awaits your function, and prints:

```
node office.js
letters: 38 bytes
bills: 18 bytes
photos: 0 bytes
Together: 56 bytes
```

`spaceOf` gives a list of `{ name, bytes }`, one for each folder that lies directly in `folder`.

**The rules**

- `bytes` is the size of all files inside, **however deep** they lie. A folder with no file in it has 0.
- **Only files count.** The disk has a size for a folder too; leave it out.
- Bytes are not letters: `₹` takes 3 on the disk.
- The biggest folder comes first. With the same size, names go from a to z.
- A file that lies directly in `folder`, such as `readme.txt`, counts nowhere.
- Names are free. A folder can be called `old.txt`, and a file just `todo`.
- With no folder at all the list is empty.

**From `node:fs/promises`**

- `await readdir(path)` gives the names of what lies directly in a folder, files and folders, in no promised order.
- `await stat(path)` tells about one of them: `size` in bytes, `isFile()` and `isDirectory()` (directory is another word for folder).

The `Sync` functions of `node:fs` are just as right.
