## Idea

Shabd hum baayein se padhte hain, isliye naamon ko seedha baayan kinaara chahiye. Number hum unke size se compare karte hain, aur size doosre sire se pata chalta hai: ikaai ke neeche ikaai, dahaai ke neeche dahaai. Ye tabhi hota hai jab column ka **daayan** kinaara seedha ho aur har number me point ke baad barabar digit hon.

## Kadam-kadam

**1. Unit ek hi baar.** Header `Price (₹)` poore column ki taraf se bol deta hai. Cells halke ho jaate hain, aur har cell ke ant me letter nahi, digit hota hai.

**2. Decimal barabar karo.** Daayan kinaara mila do to bhi `40.5` aur `112.25` ke point alag jagah padte hain. `40.50` likhne se ye theek ho jaata hai. Value wahi rehti hai.

**3. Column par nishaan lagao.** HTML me "ye column numbers ka hai" kehne wala koi element nahi hai, isliye har cell par class lagti hai:

```html
<tr>
  <th>Bottle gourd</th>
  <td class="num">10</td>
  <td class="num">112.25</td>
  <td class="num">8</td>
</tr>
```

Header par bhi lagti hai: `<th class="num">Price (₹)</th>`. Header baayein aur number daayein ho to wo do alag column lagte hain.

**4. Class karti kya hai.** Wo `text-align: right` aur `tabular-nums` lagati hai. Doosra har digit ko barabar chauda karta hai, yaani jin fonts me iska support hai unme `1` utni hi jagah leta hai jitni `8`.

## Aam galtiyan

- **Class sirf cells par.** Number khisak jaate hain aur header peeche chhoot jaata hai.
- **Class sab par.** Naamon ka baayan kinaara tedha-medha ho jaaye to unhe dhoondhna dheema ho jaata hai.
- **Cells me `g` chhod dena.** Tab daayan kinaara letters ka banta hai.

## Poora solution

[[code-tabs]]
