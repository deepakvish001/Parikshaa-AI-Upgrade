## Idea

Table do taraf padha jaata hai: row me side ki taraf, aur upar header ki taraf. Phone par har value ke upar header ki jagah nahi hai. Isliye header khud value **ke paas** aata hai: har cell apne column ka naam dikhata hai. Naam HTML me pehle se hain, CSS ko bas unhe chhaapna hai.

## Kadam-kadam

Ye sab `@media (max-width: 639.98px)` ke andar hai, isliye chaude table ko koi nahi chhoota. `.98` se 639.5 px jaisi width bhi pakdi jaati hai, jo browser zoom se aa sakti hai.

**1. Rows ab table ki rows nahi.**

```css
.rates, .rates caption, .rates tbody, .rates tr, .rates tbody th {
  display: block;
}
.rates tbody tr + tr { margin-top: 12px; }
```

Table ki asli row margin nahi leti. Block leta hai. Caption bhi list me hai, warna wo ek patle column me sikud jaata hai.

**2. Do siron wali line.**

```css
.rates td {
  display: flex;
  justify-content: space-between;
}
.rates td::before { content: attr(data-label); }
```

`attr(data-label)` usi cell ka attribute padhta hai. Bana hua text bhi ek flex item hai, sabse pehla, isliye wo left me jaata hai aur value right me. Doosre table ke columns alag hain, phir bhi koi extra line nahi chahiye.

**3. Header ko sirf aankhon se chhupao.**

```css
.rates thead {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
```

`display: none` use screen reader ke liye bhi hata deta. Yahan wo page me hi hai, bas itna chhota ki dikhe nahi.

## HTML me itne roles kyun hain

Screen reader sunne wale ko batata hai "Lowest, column 4". Ye use isliye pata hai ki elements ek table hain. `display: block` ke baad kuch browser ye bhool jaate hain aur saada text aage bhejte hain. `role="table"`, `role="row"`, `role="cell"` jaise attributes ye baat dobara kehte hain, isliye matlab CSS par nahi tika rehta.

## Cards kab galat jawab hain

Ek fasal padhne ke liye cards achhe hain. Das fasalon ke highest price ki tulna karni ho to aankh ko column me neeche chalna hota hai, aur cards use tod dete hain. Tab table ko chauda rehne do aur use uske apne box me scroll karao:

```html
<div class="scroll" role="region" aria-label="Grain rates" tabindex="0">
  <table>…</table>
</div>
```

```css
.scroll { overflow-x: auto; }
```

Page khud apni jagah rehta hai. `tabindex="0"` se keyboard wala user box tak pahunchta hai aur arrow keys se scroll karta hai. Role aur label batate hain ki box me kya hai.

## Aam galtiyan

- **`thead` par `display: none`.** Dikhne me same hai, par sunne walon ke liye column headers gayab ho jaate hain.
- **CSS me haath se likhe naam.** `td:nth-child(3)::before { content: "Came in"; }` ek table me sahi hai. Doosre me teesra column "Crates" hai.
- **`::before` media query ke bahar.** Tab laptop par har value ke saath column ka naam do baar aata hai.
- **`max-width: 640px`.** Isme 640 khud shaamil hai. `width < 640px` bilkul wahi kehta hai jo chahiye.

## Poora solution

[[code-tabs]]
