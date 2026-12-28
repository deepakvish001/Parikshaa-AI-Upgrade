## Idea

Notches chhed jaise dikhte hain, par kuch kata nahi hai. Wo page ke rang ke do gol hain jo ticket ke oopar rakhe hain. Har gol ka aadha hissa ticket par hai aur aadha bahar, jahan wo dikhta nahi. Yaani kaam itna hai: do gol banao, aur unhe sahi jagah rakho.

## Kadam-kadam

**1. Do hisse.** Ek flex row, jisme main hissa badhta hai aur stub apna `160px` rakhta hai:

```css
.ticket { display: flex; }
.ticket-main { flex: 1; }
.stub {
  position: relative;
  flex: none;
  width: 160px;
  border-left: 2px dashed #b79ccd;
}
```

`flex: none` zaroori hai. Uske bina flex item apni `width` se chhota ho sakta hai jab doosre hisse ko jagah chahiye.

**2. Gol.** `::before` aur `::after` HTML chhue bina do extra box dete hain:

```css
.stub::before,
.stub::after {
  content: "";
  position: absolute;
  left: -13px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #f4eefa;
}
.stub::before { top: -12px; }
.stub::after { bottom: -12px; }
```

`position: absolute` sabse paas wale us parent se naapta hai jiski position ho. Isiliye `.stub` ko `position: relative` mila: isse kuch hilta nahi, ye bas kehta hai "mujhse naapo".

**3. `-12` aur `-13` kyun?** 24 px ke gol ka centre uske kinare se 12 px par hai. Isliye `top: -12px` centre ko upar ke kinare par rakhta hai. Left me naap border ke andar se hota hai. 2 px ki line ka beech 1 px aur bahar hai, isliye 12 + 1 = 13.

**4. Phone ke liye ghumao.** Hisse ek ke neeche ek aate hain, isliye line upar jaati hai aur gol uske do siron par:

```css
@media (max-width: 519px) {
  .ticket { flex-direction: column; }
  .stub { width: auto; border-top: 2px dashed #b79ccd; border-left: 0; }
  .stub::before, .stub::after { top: -13px; bottom: auto; }
  .stub::before { left: -12px; }
  .stub::after { right: -12px; left: auto; }
}
```

Is query ko aise padho: "ab kya sahi nahi raha?" Width, left border, ek `bottom` aur ek `left`, sab yahan hataye gaye hain.

## Aam galtiyan

- **`content` nahi.** Tab pseudo-element hota hi nahi, aur koi error ye nahi batata.
- **Stub par position nahi.** Gol page se naape jaate hain aur uske konon me dikhte hain.
- **Phone layout jo sirf hisse ghumata hai.** Dashed line tab bhi left me rehti hai, jahan kuch phaadna hi nahi hai.
- **`::after` par `left` aur `right` dono chhod dena.** Fixed width ke saath `left` jeet jaata hai, aur notch galat side par rehta hai.

## Poora solution

[[code-tabs]]
