## Idea

Box apne aap content ko rokta nahi. Content bada ho to wo bas bahar nikal jaata hai, aur chaudai me bahar nikle to **poora page** scroll hone lagta hai. Ilaaj ye hai ki har box ke liye tay karo ki extra content kahan jaaye.

## Kadam-kadam

**1. Table.** Gyarah columns phone me dab nahi sakte. Table ko chauda rehne do aur scroll uske box ko do:

```css
.table-box {
  overflow-x: auto;
}
```

Box utna hi chauda hai jitni page me jagah hai, isliye page apni jagah rehta hai aur ungli ke neeche sirf table khisakti hai.

**2. Raids.** Scroll ke liye ek had chahiye, warna scroll karne ko kuch hai hi nahi. `max-height` had hai, size nahi: do raids do raids jitni jagah leti hain, aur barah raids 260px par ruk jaati hain.

```css
.raids {
  max-height: 260px;
  overflow-y: auto;
}
```

**3. Naare.** Line aam taur par sirf space ya hyphen par toot sakti hai. Jis shabd me dono nahi, wo chalta hi jaata hai. `overflow-wrap: break-word` shabd ke andar tootne deta hai, par sirf tab jab shabd apni alag line me bhi na samaye.

## Aam galtiyan

- **`auto` ki jagah `hidden`.** Page saaf dikhta hai, par Total column gayab hai aur koi us tak pahunch nahi sakta. `body` par `overflow-x: hidden` se bhi yahi hota hai.
- **`height: 260px`.** Lambi list ke liye theek, par chhoti list me badi khaali jagah reh jaati hai.
- **`word-break: break-all`.** Ye line ke ant me aane wale har shabd ko kaat deta hai, "pressure" ko bhi.

## Jaan lo

Jo box scroll hota hai, us tak keyboard se bhi pahunchna chahiye. Isiliye HTML in boxes ko `tabindex="0"` aur ek naam deta hai: Tab dabao, phir arrow keys chalao.

## Poora solution

[[code-tabs]]
