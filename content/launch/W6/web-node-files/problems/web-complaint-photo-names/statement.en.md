Students of Sarayu hostel send photos with their complaints. They lie in folders inside `photos`, beside the folder `tools`. Tenzin types where one lies, as seen from `photos`:

```
node tools/photo.js fan/room-12.JPG
```

**Finish `tools/photo.js`.** It prints:

```
Name: room-12
Kind: photo
File: photos/fan/room-12.JPG
```

It opens nothing, so the photo need not be there.

- **Name** is the file's own name without its ending. The ending begins at the last dot: `room.12.jpg` gives `room.12`. A name with no dot has no ending.
- **Kind** comes from `kinds.js`. Capitals in the ending do not matter. No ending, or one not on that list: `unknown`.
- **File** is the path from the hostel's folder, letters as typed, each `..` worked out: `fan/../tap/leak.png` gives `photos/tap/leak.png`.
- **Only what lies inside `photos` is allowed.** `../keys.txt` leads out. So do `../photos-old/tap.jpg`, another folder, and `/keys/tap.jpg`, which begins at the root of the disk. Then standard output stays empty, standard error gets `Not in photos: ../keys.txt` with the word as typed, and the exit code is 1.
- The answer is the same **whichever folder the program is started from**.

**From `node:path`**, beside `join`:

| Call | Gives |
|---|---|
| `basename("a/tap.png")` | `tap.png` |
| `basename("a/tap.png", ".png")` | `tap` |
| `extname("a/tap.png")` | `.png` |
| `resolve("/home/meera", "../raju")` | `/home/raju` |
| `relative("/home", "/home/raju/a")` | `raju/a` |
