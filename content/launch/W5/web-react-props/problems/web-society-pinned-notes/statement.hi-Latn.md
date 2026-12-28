Shanti Kunj ke notice board par har note me ek pin aur ek title hota hai. Kaagaz har baar wahi hai, par us par likha hua alag hai: ek vaakya, ek list, ek button. Abhi sirf titles dikhte hain. **`pinned-note.jsx` me component `PinnedNote` ko poora karo, taaki har note wo dikhaye jo board usme rakhta hai.** Board, `society-board.jsx`, diya hua hai. Wo tumhare component ko ek khulne wale aur ek band hone wale tag ke saath use karta hai:

```jsx
<PinnedNote title="No water on Thursday">
  <p>The tank will be cleaned…</p>
</PinnedNote>
```

Dono tags ke beech ka sab kuch tumhare component tak ek prop bankar pahunchta hai, jiska naam tay hai: `children`. Ise `title` ki tarah brackets me lo, aur kisi bhi value ki tarah braces me page par rakho.

Har note ek element hai jiski class `note` hai. Usme upar se neeche ye hota hai:

- pin (pehle se hai)
- title, ek `<h2>` me (pehle se hai)
- title ke neeche, tags ke beech ka sab kuch, ek baar, aur usi order me

Note ka button chalna chahiye, aur ek note ke andar doosra note bhi ho sakta hai.

**Example.** Note `Sunday clean-up: bring` apna title dikhata hai aur uske neeche teen cheezon ki list: `Gloves`, `Old newspapers`, `A jute bag`.
