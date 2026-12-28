## Idea

Tum chaaho to 24 items me se har ek ko uski row aur column de sakte ho. Phir har naye plan ko naya CSS chahiye. Behtar ye hai: **items ko khud baithne do, aur sirf khaas items batayein ki wo kitne bade hain**. Aam item ek jagah leta hai. `double` do rows leta hai. `wide` pehli line se aakhri line tak jaata hai.

## Kadam-kadam

**1. Paanch din.** Column badh sakta hai, par uski ek sabse kam width hai:

```css
.plan {
  display: grid;
  grid-template-columns: repeat(5, minmax(112px, 1fr));
  gap: 8px;
}
```

Browser items ko HTML ke order me grid me rakhta hai: Monday se Friday, phir agli row. Dinon ke naam ke baad har period ek row bharta hai.

**2. Lamba period.**

```css
.double {
  grid-row: span 2;
}
```

`span 2` bas itna kehta hai: "jahan bhi baithun, wahan se do rows". Uske neeche ki jagah ab bhari hui hai. Agli row bharte samay browser use chhodkar aage badhta hai, aur Wednesday ka item Wednesday ke neeche hi rehta hai.

**3. Lunch.**

```css
.wide {
  grid-column: 1 / -1;
}
```

Ye lines ke number hain, columns ke nahi. Paanch columns ki chhah lines hoti hain. `-1` aakhri line hai, ant se gini hui, isliye school columns me Saturday jod de tab bhi ye sahi rehta hai. `span 5` bhi chalta hai, par tab 5 ko haath se badalna padega.

Ek seema hai: `-1` sirf un columns ya rows ko ginta hai jo tumne khud likhe hain. Humne rows nahi likhi, isliye `grid-row: 1 / -1` aakhri period tak nahi pahunchega.

**4. Chhoti screen.** Paanch dinon ko 5 × 112 + 4 × 8 = 592 px chahiye. Phone me itna nahi hai, isliye scroll plan ke bahar wale box ko milta hai:

```css
.scroll {
  overflow-x: auto;
}
```

`auto` tabhi scroll deta hai jab zaroorat ho. HTML me is box par `tabindex="0"` aur ek naam hai, isliye arrow keys se bhi ise khiskaya ja sakta hai.

## Aam galtiyan

- **`grid-column: 1 / 5`.** Ye wahin khatam hota hai jahan Friday shuru hota hai. Paanch columns me aakhri line 6 hai, ya `-1`.
- **Lunch ke liye `grid-row: 4`.** Class 8 B ke liye sahi hai. Class 5 A me assembly bhi hai, aur dono wide items row 4 par aa jaate hain, ek ke upar ek.
- **Dinon ke liye `minmax(0, 1fr)`.** Kuch scroll nahi hota, par phone par ek din lagbhag 62 px chauda hai aur shabd apne box se bahar nikalte hain.
- **`.scroll` par scroll nahi.** Din apni width rakhte hain, aur poora page sideways khisakta hai, title ke saath.

## Poora solution

[[code-tabs]]
