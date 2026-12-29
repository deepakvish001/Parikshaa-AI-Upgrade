**Finish `components/hut.tsx`, the part that draws one hut, so that one silent hut does not break the page `Huts tonight`.** Today the radio of Saddle Hut is broken and the whole page fails. The page and `groupsTonight()` in `lib/huts.ts` are ready. `groupsTonight(id)` gives a promise: of a list of group names, or of an error when the hut does not answer.

Under the hut's name, which is always there, the part shows one of three things:

- **There are groups:** one `<li>` for each, in the order given.
- **The list is empty:** the text `No group tonight`, and no `<li>`.
- **The hut did not answer:** the text `No answer from this hut`, and no `<li>`.

The last two are not the same news. In the first the hut is free; in the second somebody has to walk up and look. So never show one for the other.

One silent hut must not touch the others, and the page opens even when all three are silent. The error's own words name the club's radio relay. They are for the server's log, never for the page.
