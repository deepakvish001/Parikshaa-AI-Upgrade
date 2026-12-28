## Idea

Flex row ki do dishayein hoti hain, aur har ek ki apni property. `justify-content` row ki **lambai** me kaam karta hai, `align-items` uske **aar-paar**. Bill ki line aur stamp alag kaam lagte hain, par dono me sawaal ek hi hai: lambai me cheezein kahan jaayein, aur aar-paar kahan?

## Kadam-kadam

**1. Line.** Do children, ek-ek kinare par. Yahi `space-between` hai: saari khaali jagah unke beech chali jaati hai.

```css
.line {
  display: flex;
  justify-content: space-between;
}
```

**2. Beech ki seedh me.** Tum kuch na kaho to children row jitne oonche khinch jaate hain, aur unka text upar se shuru hota hai. Tab lambe naam ka daam pehli line ke saamne rehta hai. `align-items: center` dono ke beech ko ek level par laata hai.

**3. Unhe door rakho.** `space-between` wahi jagah baantta hai jo **bachi** hai. Lamba naam sab le leta hai, kuch bachta nahi, aur text daam tak pahunch jaata hai. `gap` pehle hi nikaal liya jaata hai, naam ko width milne se pehle:

```css
.line {
  align-items: center;
  gap: 16px;
}
```

**4. Stamp.** Ek child, dono taraf se beech me:

```css
.stamp-panel {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

Tumne kahin nahi likha ki panel kitna ooncha hai. Isliye ye dono bills par aur phone par chalta hai.

## Aam galtiyan

- **Do me se sirf ek property.** Akele `justify-content: center` se stamp upar se neeche tak khinch jaata hai.
- **Naam ki fixed width.** Tab daam tumhare andaze wali jagah par khada hota hai, kinare par nahi.
- **Stamp ko margin se neeche dhakelna.** Ek panel par baith jaata hai, par agle bill ki oonchai alag hai.

## Poora solution

[[code-tabs]]
