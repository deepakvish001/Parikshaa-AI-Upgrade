47 lots of cotton came to the yard this week. The register shows ten of them, and nothing on it works yet. **Make it work in `register.tsx` and `lot-table.tsx`.** The other files are fixed. Keep the markup, labels, ids and classes.

**Which lots**

- **Village**, **Farmer** (a part of the name, any capitals, spaces at the ends ignored) and **Unsold only** work together.
- The heads Village, Bales and Rate sort: the first press up (6 before 9, A before B), the second down, the third back to the order of the register. Another head starts with up. Lots that are equal always stay in the order of the register, going down too.
- Only the sorted head has `aria-sort` with `ascending` or `descending`.

**Pages**

- **Lots a page** is 5, 10 or 20. When it changes, the first lot of the page stays in view: `11 to 15` at 5 becomes `11 to 20` at 10, or `1 to 20` at 20. Pages always count from lot 1.
- A new filter or sort goes to the first page.
- `#range` says `11 to 20 of 47 lots`, `1 to 1 of 1 lot` or `No lots found`.
- At an end, Previous or Next has `aria-disabled="true"`, does nothing and keeps the focus.

**Ticks**

- A tick stays with its lot through pages, filters and sorts.
- The box `This page` in the head is `true` when the whole page is ticked, `false` when no lot of it is, else `"mixed"`. A press on `true` unticks this page, otherwise it ticks all of it. Other pages keep their ticks.
- `#chosen` counts all ticked lots, seen or not: `1 lot chosen, 12 bales`, `3 lots chosen, 124 bales`, `Nothing chosen`.
- **Clear the ticks** clears them all.

Submit does not pass with a type error.

**Example.** Choose the village Pulgaon: `1 to 10 of 12 lots`. Press Bales twice: lot 322 with 41 bales stands on top. Tick it: `1 lot chosen, 41 bales`.
