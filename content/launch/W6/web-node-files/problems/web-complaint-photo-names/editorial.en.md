## The idea

A path looks like a text, but it is a way to a place. Two texts can lead to the same place, and two that look alike can lead to different ones. So first work out the place, then ask about it. The functions of `node:path` do this with the letters alone; they never look at the disk.

## Step by step

**1. Start from the program.** `import.meta.dirname` is `tools`. One step up is the hostel's folder, and `photos` lies in it.

**2. Work out the place.**

```js
const file = resolve(photos, word);
```

`resolve` walks as you would in a terminal: into `photos`, then along the word. Each `..` goes one folder up, and a word that begins with `/` starts again from the root of the disk.

**3. Is it inside?** Everything inside `photos` begins with the path of `photos` **and a slash**. `sep` is that slash (on Windows it is `\`).

**4. Take it apart.** `extname` takes the ending from the last dot. `basename(file, ending)` takes the ending off only if it is written in exactly the same way, so make it small for the list alone.

**5. Show the way.** `relative(project, file)` is the path from the first place to the second.

## Common mistakes

- **`startsWith(photos)` without the slash.** `photos-old` begins with the same letters.
- **Looking for `..` in the word.** This refuses `fan/../tap/leak.png`, which never leaves `photos`. And with `join`, `/keys/tap.jpg` slips in as `photos/keys/tap.jpg`: `join` only glues, while `resolve` treats a leading `/` as a new start.
- **`split(".")`.** `room.12.jpg` falls into three pieces, and the second is not the ending.
- **`relative(".", file)`.** `"."` is the current folder. The answer is right only as long as the program is started from the hostel's folder. `resolve("photos", word)` leans on the current folder in the same way.

## At work

Every program that takes a file's name from outside needs steps 2 and 3. Without them a visitor asks for `../../passwords.txt` and gets it. This hole is old, has a name (path traversal), and is still found every year.

## The whole solution

[[code-tabs]]
