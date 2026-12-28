## Idea

Picture aur uska caption ek hi cheez hain. Screen par ye dikh jaata hai, kyunki dono paas-paas hain. HTML me ye baat likhni padti hai: **`<figure>` me cheez rehti hai, `<figcaption>` me uske shabd.** Phir caption aur `alt` aapas me kaam baant lete hain.

## Kadam-kadam

**1. Har stop ka ek dabba.** `div` kuch nahi batata. `<figure>` kehta hai: ye sab ek saath hai, aur iska caption bhi hai.

```html
<figure>
  <img id="gate" src="gate.svg" width="800" height="600" alt="Stone gate with a pointed arch between two round towers">
  <figcaption>Built in 1742 by Rani Kamla, so that grain carts could be counted.</figcaption>
</figure>
```

Caption figure ke seedhe andar hota hai, sabse pehle ya sabse aakhir me.

**2. Dono text ka kaam baanto.** Caption sab padhte hain. `alt` sirf unke kaam aata hai jin tak picture nahi pahunchti. Isliye caption saal aur banane wale ka naam jodta hai, aur `alt` wo batata hai jo aankh dekhti. Dono ko ek ke baad ek padho: saath me baat poori ho, par kuch dohraya na jaaye.

**3. Do pictures, ek kahani.** "Tab aur ab" ek tulna hai. Dono pictures ek figure me baithti hain, har ek ka apna `alt`, aur ek caption dono ke liye bolta hai.

**4. Sajawat ko rehne do.** Ornament me aisa kuch nahi jise caption chahiye. Uske aas-paas figure lagana aisi cheez ka elaan karna hai jo hai hi nahi.

## Aam galtiyan

- **Caption figure ke neeche.** `</figure>` ke baad `<p>` me ho to wo bas agla paragraph hai.
- **Caption ki copy `alt` me.** Sunne wala kahani do baar sunta hai, phir bhi nahi jaanta ki gate kaisa dikhta hai.
- **Tulna ke har hisse ka alag figure.** Tab caption sirf ek hisse ka reh jaata hai.
- **Har picture par figure.** Ye us content ke liye hai jiski taraf tum ishaara karoge, icons aur borders ke liye nahi.

## Poora solution

[[code-tabs]]
