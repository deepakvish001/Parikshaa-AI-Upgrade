## Idea

Class milne se pehle hi link apne baare me bahut kuch bata deta hai. Uske address se dikhta hai ki wo file hai, phone number hai ya page. Square brackets wala selector yahi padhta hai. Phir office kal naya circular jode, to use bina kisi extra kaam ke sahi roop mil jaata hai.

## Kadam-kadam

**1. Address ka ant.** File kis tarah ki hai ye uske ant me likha hota hai, isliye `$=` lo, aur dot bhi rakho:

```css
a[href$=".pdf"] {
  color: rgb(170, 24, 44);
}
```

**2. Shuruaat.** Link kis tarah ka hai ye address ke shuru me likha hota hai. `^=` ke saath `tel:` phone numbers dhoondhta hai. Colon zaroori hai, kyunki `telephone-list.html` page bhi `tel` se hi shuru hota hai.

**3. Kahin bhi.** `leave` shabd file ke naam me ho sakta hai ya folder me, isliye `*=` chahiye.

**4. Bas maujood hona.** `download` ki value se hume koi matlab nahi:

```css
a[download] {
  background-color: rgb(222, 235, 250);
}
```

Ye akele `download` ko bhi dhoondhta hai aur `download="uniform-order-2026.pdf"` ko bhi.

**5. Theek yahi.** `li[data-state="new"]` poori value milata hai, isliye `renewed` bahar rehta hai.

Pehli row aur uske link par teen rule lagte hain. Wo alag-alag cheezein badalte hain, isliye teeno ek saath dikhte hain.

## Aam galtiyan

- **Har jagah `*=`.** `[href*="pdf"]` PDF ke baare me likhe help page ko bhi pakad leta hai, aur `[data-state*="new"]` `renewed` ko bhi. Sabse tang roop chuno jo phir bhi sach ho.
- **`[download=""]`.** Ye sirf khaali attribute dhoondhta hai, aur file ke naam wale chhoot jaate hain.
- **Colon bhool jaana.** `[href^="tel"]` pehli list par sahi dikhta hai aur purani list par galat ho jaata hai.
- **`^` aur `$` ki adla-badli.** `^` shuruaat hai, `$` ant hai.

## Poora solution

[[code-tabs]]
