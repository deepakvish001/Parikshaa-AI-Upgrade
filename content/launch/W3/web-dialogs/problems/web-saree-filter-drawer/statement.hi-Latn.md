Meena Saree House ke page par `Filters` button kuch nahi karta. **`script.js` likho** taaki wo drawer `#filters` khole. HTML, CSS aur `list.js` pakke hain.

`<dialog id="filters">` poori screen bharta hai. Jo drawer jaisa dikhta hai wo uske andar ka `.sheet` hai, right side par. Uske bagal ka andhera hissa dialog ka hi hai.

**Khulna**

- `Filters` (`#open`) dialog ko **modal** ki tarah kholta hai: peeche ka page use nahi ho sakta.
- Boxes wahi filters dikhate hain jo list **abhi** use kar rahi hai. Shuru me koi tick nahi hai.

**`Show`** (`#show`)

- List sirf tick kiye hue fabrics ki sarees dikhati hai, aur drawer band hota hai. List aur uski ginti ke liye `list.js` me ek function hai: `showSarees(["Cotton", "Linen"])`. Khaali array har saree dikhata hai.

**Bina use kiye band karna**

- `Close` (`#close`), `Escape` key, aur `.sheet` ke bagal ke andhere hisse par click drawer ko band karte hain. List waisi hi rehti hai.
- Jo ticks use nahi hue wo bhula diye jaate hain: agli baar khulne par phir list ke filters dikhte hain.

**`.sheet` ke andar ka click** drawer ko kabhi band nahi karta, jab tak wo `Show` ya `Close` par na ho. Heading aur khaali jagah par bhi yahi baat hai.

Har baar band hone ke baad focus phir `Filters` par hota hai.

**Example.** `Silk` tick karo, `Show` dabao: 3 sarees. Phir kholo, `Linen` bhi tick karo, andhere hisse par click karo: ab bhi 3 sarees. Phir kholo: sirf `Silk` tick hai.
