Savitri listens to the notice board of Chandanpur with a screen reader. She asks it for the headings and hears "Notice board, Important, Read this, New, Important, Read this". To find the news about water she must hear everything. **Change the elements in `index.html`** so that they say what each part is. All words, their order and the class names stay, and the page looks the same.

1. **The three groups.** "Water", "Ration and schemes" and "Meetings" are parts of this page. A screen reader lists each one as a region, and its name is the group's title.
2. **The five notices.** Each notice is complete alone: cut out and pinned at the bus stop, it still makes sense. Use the element for such a piece.
3. **The three `pins` boxes** only put notices side by side. They get the element that means nothing.
4. **The headings.** The group titles come one level below "Notice board", and the `subject` lines one level below those. Small labels such as "Important" are not headings.
5. **The dates.** A program can read the day of each notice as year, month, day.

**Example.** The heading of the third notice is "Ration cards: bring your papers". Its date still shows "29 January 2027", and a program reads `2027-01-29`.
