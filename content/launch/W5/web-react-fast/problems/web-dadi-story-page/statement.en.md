Dadi reads tonight's story on the tablet, with larger letters or on night paper. The page works, but each tap on the tools draws all 8 paragraphs again. The strip on top counts them in `Paragraphs drawn`. **Change `reading-page.tsx` so that the tools draw no paragraph.** The other files are fixed.

- **Smaller letters**, **Larger letters** and **Night paper** leave `Paragraphs drawn` as it is.
- **A meaning that is open stays open** when the size or the paper changes. The button that was pressed keeps the focus.
- A tap on a dotted word opens or closes its meaning. That draws this one paragraph.

Everything else goes on as now:

- `#paper` stands around the tools and the story. It has the class `size-1` to `size-5`, at first `size-2`, and `night` on night paper.
- The tools stand above and below the story. Both sets work and always say the same: `Size 2 of 5` in `.size-now`, and `aria-pressed` on **Night paper**.
- At size 1 **Smaller letters** has `aria-disabled="true"` and does nothing. At size 5 this is so for **Larger letters**.

Keep the texts, labels, classes and ids. Submit does not pass with a type error.

**Example.** Open the meaning of `gale`, press **Count from here**, then **Larger letters**. Both tools say `Size 3 of 5`, the meaning is still open, and the strip says `Paragraphs drawn: 0`.
