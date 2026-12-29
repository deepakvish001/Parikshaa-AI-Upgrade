**Repair two things in `style.css`.** The HTML and `base.css` are fixed. Each `.photo` has a `.picture` and a `.caption` over its bottom. Now the dark caption panel hides a third of the photo, and nothing shows that one photo is away at another museum.

**Caption panel**

- Its background colour stays `#20160e`, but only 70% solid, so the photo shows through a little.
- The words stay fully solid: `.name` in `#fff6e2` and `.year` in `#f2c978`. Nothing of the photo shows through a letter.
- This is so for all four captions.

**The photo that is away**

- The card with class `on-loan` keeps its place, but its `.picture` is faded to an `opacity` of 0.35.
- Its white card, caption panel, words and red `.stamp` do not fade.
- The other three pictures stay at full strength.

Example: behind "The first morning train" you see the rails through the panel. "The ferry to the melon fields" is pale, but its caption is as easy to read as the others.
