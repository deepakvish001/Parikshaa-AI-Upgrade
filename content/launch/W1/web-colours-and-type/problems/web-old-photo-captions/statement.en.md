The town museum shows its old photos on a wall page. Each `.photo` has a drawn `.picture` and a `.caption` that lies over the bottom of it. Today the dark caption panel hides a third of every photo. One photo has also gone to another museum, and nothing shows it. **Repair both in `style.css`.** The HTML and `base.css` are fixed.

**The caption panel**

- Its background colour is still `#20160e`, but only 70% solid, so the photo shows through a little.
- The words on it stay fully solid: `.name` in `#fff6e2` and `.year` in `#f2c978`. Nothing of the photo shows through a letter.
- This is so for all four captions.

**The photo that is away**

- The card with the class `on-loan` keeps its place, but its `.picture`, the whole drawing, is faded to an `opacity` of 0.35.
- Its white card, its caption panel, the words and the red `.stamp` do not fade: visitors must still read them.
- The other three pictures stay at full strength.

Example: behind "The first morning train" you can see the rails through the panel, and the words are as bright as before. "The ferry to the melon fields" is pale, but its caption is as easy to read as the others.
