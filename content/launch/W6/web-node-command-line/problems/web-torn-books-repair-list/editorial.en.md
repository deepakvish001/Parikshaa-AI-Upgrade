## The idea

A tool with commands is several small programs under one name. Each has its own options and its own number of words. So write them down in a **table**, find every wrong call by that table, and only then touch the file. What the tool remembers is in the file and nowhere else: each run reads it, changes it and ends.

## Step by step

**1. The command.** The first word chooses the entry, the rest goes to `parseArgs` with that entry's options:

```js
list: { run: list, options: { all: flag }, words: 0 },
```

`list --urgent` is now an unknown option without a line of code for it. `allowPositionals` lets titles and ids through, and `--` is understood: everything after it is a plain word, dash or not.

**2. Two kinds of failure.** 2 says "you called me wrongly", 1 says "I understood, but it could not be done". A script can write `repairs done 4 || echo "ask Meera"`, or look at the number and tell the two apart.

**3. Reading the file.** No file and a broken file are two different things. Look at the error's code:

```js
if (error.code === "ENOENT") return { nextId: 1, repairs: [] };
```

A file that is there but cannot be understood holds somebody's work. Stop, and leave it for a person to mend.

**4. Ids.** Somebody may have written "5" on a slip inside the book. If 5 is given out again, the slip lies. Neither the count of books nor the greatest id can know what was cut out, so the file remembers `nextId`.

**5. A real command.** `bin` tells npm which name belongs to which file. After `npm link` in this folder, `repairs list` works everywhere. On Linux and macOS the shell needs the line `#!/usr/bin/env node` to know who reads the file; JavaScript itself skips it.

## Common mistakes

- **`catch { return empty; }`** around everything. One missing bracket, one `add`, and the whole list is gone.
- **One set of options for all commands.** A wrong option is then ignored in silence.
- **Saving before the last look.** Test the id and the title first; `save` comes at the end.

At work one also writes to a second file and renames it over the first, so that a power cut never leaves half a list.

## The whole solution

[[code-tabs]]
