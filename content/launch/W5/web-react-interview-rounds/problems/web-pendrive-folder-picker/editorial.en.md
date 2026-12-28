## The idea

The page shows ticks, half ticks, sizes, open folders and a total. Keep them all and they will soon disagree. **Four things are enough:** the ids of the ticked files, the ids of the opened folders, the text of Find, and the last item that had the focus. A folder is never ticked by itself. Its files are.

## Step by step

**1. What is under a folder.** One function that calls itself carries most of the page:

```ts
export const filesIn = (item: Item): readonly OfficeFile[] =>
  item.kind === "file" ? [item] : item.inside.flatMap(filesIn);
```

Size, mark, total and the order for the drive all come from it. For the mark, count first: no ticked file gives `false`, all give `true`, the rest is `mixed`.

**2. A flat list of the shown rows.** `rowsOf` walks down the open folders and returns each row with its level and its `parent`. The keys then need no tree at all: ArrowDown is `rows[place + 1]`, End is the last row, ArrowLeft goes to `parent`.

**3. Find changes the view, not the memory.**

```ts
const open = item.kind === "folder" && (find !== "" || opened.has(item.id));
```

With a text every folder counts as open, but `opened` is not touched. Empty the field and the old picture is back, with no code for it.

**4. One place for the Tab key.** If the last visited item is among the rows, it has `tabindex="0"`, else the first row has it. This too is worked out in each drawing.

## Common mistakes

- **`files.every(…)` alone.** For a folder without files it is `true`, so Old scans looks ticked.
- **A tick on all files while finding.** The office asked for two maths papers and gets the whole folder.
- **Find opens the folders for good.** Nobody closes them afterwards.
- **The tab stop on a hidden row.** The Tab key jumps past the tree.
- **No `preventDefault`.** The page scrolls with every arrow and every Space.

## In the interview

Take ten minutes for the state and say aloud what you will not store. Then `tree.ts`, then clicks and the total, then the keys. Leave Find for last: with the flat list it is one more condition. An interviewer will ask for a thousand files. Then you would work out the sizes once, outside the component, and draw only the rows in view.

## The whole solution

[[code-tabs]]
