The school office fills a pen drive of 64 MB. **Write the folder picker in `picker.tsx` and `tree.ts`.** The rest is fixed: folders in `office.ts`, the inside of a row in `row-face.tsx`.

**The tree**

- Each folder and file shown is one `role="treeitem"` with the item's `id`, its name as `aria-label`, `aria-level` (1 outermost), `aria-checked`, and on a folder `aria-expanded`. At first all folders are closed; what stands in a closed one is not on the page.
- A folder's note is the size of all files under it, at any depth: `23 MB`. It is `true` when all are ticked, `false` when none is, else `mixed`. The empty folder says `empty` and stays `false`.
- Space, or a click on the row, ticks or unticks a file. On a folder it ticks all files under it, or unticks them if all are ticked.

| Key | What it does |
|---|---|
| ArrowDown, ArrowUp | next, previous row |
| ArrowRight | opens a closed folder; in an open one, to its first item |
| ArrowLeft | closes an open folder; else to the folder around it |
| Home, End | first, last row |
| Enter, or a click on the arrow | opens or closes a folder |

The focus stands on the item itself. One has `tabindex="0"`, the others `-1`: the last that had the focus or, if it is not shown, the first row.

**Find a file**

- Shows only files whose name holds the text, in any case and without outer spaces, and the folders above them, all open. They cannot be closed, so ArrowLeft goes up. No match: `#none` says `No such file`.
- A tick on a folder now means only the files shown under it. Its size and mark still speak of all its files.
- With the field empty again, folders are open or closed as before.

**The pen drive**

- `#chosen` says `Chosen: 1 file, 4 MB of 64 MB`, or `3 files`. Above 64 MB `#over` says `10 MB too much`; else it is not there.
- Copy is disabled above 64 MB and with nothing chosen. It gives the chosen files to `copyToDrive` of `drive.ts`, in the tree's order.

Submit does not pass with a type error.

**Example.** Find `maths`, tick Exams: `Chosen: 2 files, 9 MB of 64 MB`, and Exams is `mixed`.
