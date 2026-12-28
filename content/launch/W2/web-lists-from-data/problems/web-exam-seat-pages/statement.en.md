47 students crowd around one sheet of paper to find their seat. **Write `script.js`** so that the list comes in pages of ten. The students are in `STUDENTS`, in `data.js`, in the order of their seats (a fixed file).

**The rows.** `#seats`, the table's body, has one `<tr>` for each student of the page, with three `<td>`: seat, name, branch.

**The buttons.** `Next` (`#next`) and `Previous` (`#previous`) go one page on and one page back. `Previous` is `disabled` on the first page, `Next` on the last.

**The range.** `#range` says which students are shown: `Showing 11 to 20 of 47`. A short last page ends with the last student: `Showing 41 to 47 of 47`.

**The branch.** The select `Branch` (`#branch`) leaves only the students of one branch; `All branches` (value `all`) shows everybody. Pages and range then count only these. Every choice starts again on page 1.

- No page is ever empty: a branch with exactly 10 students has one page.
- If a branch has no students, there are no rows, `#range` says `No student in this branch` and both buttons are `disabled`.

**Example.** On page 3 somebody chooses `Mechanical`, with 11 students. The page shows `Showing 1 to 10 of 11`. After `Next` it shows one row and `Showing 11 to 11 of 11`.
