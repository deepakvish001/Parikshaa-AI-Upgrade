## Idea

Do cheezein har waqt pata honi chahiye: kaunse plots chune hain, aur Tab kis ek plot tak pahunchta hai. Clicks aur keys bas inhi do ko badalte hain. Agar har raasta unhi do functions se jaaye, `goTo` aur `press`, to dono kabhi alag baat nahi kahenge.

## Kadam dar kadam

**1. Text ki duniya se ek hi baar niklo.** `toPlot` button ka `dataset` padhta hai aur numbers wala `Plot` deta hai. Baaki file me `string | undefined` kahin nahi, aur `plot.col > from.col` numbers ko milata hai.

**2. Event se plot tak.** `event.target` button ke andar ka naam, button khud, ya water tank ho sakta hai. `plotOf` `Plot` deta hai, ya tank ke liye `undefined`. Dono listeners usi se poochhte hain, aur plot na ho to dono nikal jaate hain.

**3. Sabse paas wala plot.** List map ke order me hai. Isliye row ka pehla plot jiska column bada hai, wo daayin taraf sabse paas hai, aur aakhri plot jiska column chhota hai, wo baayin taraf sabse paas hai:

```ts
case "ArrowRight": return row.find((plot) => plot.col > from.col) ?? from;
case "ArrowLeft": return row.filter((plot) => plot.col < from.col).at(-1) ?? from;
```

Yahan kisi ko tank ka pata nahi. `?? from` chhat ka kinara hai: `find` aur `at` `undefined` de sakte hain, aur TypeScript tumse kehlwata hai ki tab kya hoga. Kisi aur key ke liye `goal` `undefined` deta hai, aur browser us key ke saath apna kaam karta hai: isi tarah Tab chalta rehta hai.

**4. Ek Tab stop.** `goTo` ek plot ko `0` deta hai, baaki ko `-1`, aur phir focus. Click bhi isi se jaata hai.

**5. Enter aur Space ke liye koi line nahi.** `button` dono ko click bana deta hai.

**6. Key event ka type.** `map` ek `Element` hai, aur uske liye TypeScript `keydown` par sirf `Event` ka waada karta hai. `instanceof KeyboardEvent` poochhta hai, aur `key` mil jaata hai. `HTMLElement` hota to sahi type apne aap milta.

## Aam galtiyan

- **Enter ko `keydown` par bhi sambhaalna.** Click bhi aata hai: ek hi press me chuna aur chhoda.
- **Sirf `col + 1` dekhna.** Focus tank ke saamne atak jaata hai.
- **`tabindex` ke bina `focus()`.** Tab phir kisi doosre plot par jaata hai, aur Shift+Tab purane par laut-ta hai.
- **`as Plot`, `as KeyboardEvent`.** Dono aaj sach hain. Jab sach na rahein, compiler bata nahi payega.

## Poora solution

[[code-tabs]]
