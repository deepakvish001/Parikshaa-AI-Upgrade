## The idea

Writing takes time, and while it lasts the file is neither the old one nor the new one. You cannot make that moment go away. But you can choose **which** file it happens to: one that nobody needs yet.

## Step by step

**1. Read `fees.json` and add the payment**, all in memory. The disk has not changed.

**2. Write the whole new register beside it**, as `fees.new.json`. A cut here breaks only that file.

**3. Rename it to `fees.json`.** The name `fees.json` now leads to the new file. The disk does this in one step: before it everybody sees the old register, after it the new one, and never half of one.

| Power goes | `fees.json` | Left over |
|---|---|---|
| in the write | old, whole | half a file |
| just before the rename | old, whole | a whole new file |
| after the rename | new, whole | nothing |

**4. What about the left-over?** Nothing. The next run never reads it. It writes over it, since the name is always the same, and the rename takes it away.

## Common mistakes

- **A copy first, then writing in place.** The copy saves the numbers, but `fees.json` itself still breaks, and somebody has to notice and bring the copy back.
- **Removing the old file before the rename.** `rename` takes the place of the old file by itself. With `remove` there is a moment without any register.
- **Going on from the left-over.** After a cut just before the rename it can be read, and looks right. But it holds a payment that nobody was told is saved, and Meera Nair enters it a second time.
- **A new name each time.** Then every power cut leaves one more file in the folder.

## At work

`npm` and many editors save important files in this way. Two things to know there:

- **Both names in the same folder.** Between two disks a rename is not possible: Node throws `EXDEV`. Then only a copy is left, and a copy can break in the middle.
- **A real disk keeps text in memory for a while.** Our `write` was done when it returned. With Node's own `writeFile`, add `{ flush: true }`: it waits until the text really lies on the disk. If only the program stops, and not the power, you do not need it.

## The whole solution

[[code-tabs]]
