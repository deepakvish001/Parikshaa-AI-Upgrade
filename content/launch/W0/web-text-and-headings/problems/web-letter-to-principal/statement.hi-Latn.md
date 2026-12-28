Farida ne apni principal ko letter type kiya. Address ek hi line me chala jaata hai. Message me khaali jagah dikhti hai, par wo asal me ek hi lamba paragraph hai.

Nayi line aur naya paragraph do alag cheezein hain:

- `<br>` ek hi paragraph ke **andar** nayi line shuru karta hai. Ise wahan lagao jahan lines ek saath ki hain: address, kavita. Isme koi text nahi hota, isliye iska **closing tag nahi** hota.
- `<p>` me ek baat hoti hai. Nayi baat ke liye paragraph band karo aur naya `<p>` kholo. Do paragraphs ke beech ki jagah apne aap aati hai.

**`index.html` me do kaam karo:**

1. Address ko **ek** hi `<p class="address">` rehne do. Uski pehli chaar lines me har ek ke baad ek `<br>` lagao, aakhri line ke baad nahi.
2. `<div class="message">` me (`<div>` bas ek box hai) **teen** `<p>` banao. Wo `My name is`, `From 13 July` aur `Please let` se shuru hote hain. Is box ke saare `<br>` hata do.

Do paragraphs ke beech koi `<br>` nahi. Saare shabd wahi rahenge. Ant ka closing pehle se sahi hai.

Example, kavita ki do lines aur phir ek nayi baat:

```html
<p>
  Rain on the roof,<br>
  tea on the stove.
</p>
<p>I wrote this in July.</p>
```
