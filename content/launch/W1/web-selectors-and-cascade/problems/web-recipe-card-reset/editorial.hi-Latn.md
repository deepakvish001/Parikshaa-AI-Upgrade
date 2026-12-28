## Idea

Sahi rang aur font cards me pehle se hain. Isliye jawab me koi value copy nahi hoti. Har property ke liye bas itna batana hai ki **value kahan se aaye**: parent se, ya CSS ki apni shuruaat se.

## Kadam-kadam

**1. Links aur buttons parent se poochte hain.** Text ka rang neeche behta hai, phir bhi link par nahi dikhta, kyunki kit ka `a { color: … }` seedha link se baat karta hai. Seedha rule hamesha behkar aayi value se jeetta hai. `inherit` bhi ek seedha rule hai, aur wo kehta hai "jo mere parent ka hai wahi lo":

```css
.recipe a { color: inherit; }
.recipe button { color: inherit; font: inherit; }
```

`font` ek shorthand hai, isliye ek hi line family aur size dono le aati hai. Teen syaahi wale teen cards ke liye koi alag rule nahi chahiye.

**2. Place wali line parent ko mana karti hai.** `.place` par koi rule nahi lagta; uska tirchhapan aur phailaav `.head` se behkar aata hai. `initial` use rok deta hai. In teen properties ke liye uska matlab `normal`, `normal` aur `none` hai.

**3. Quote ko dono chahiye.** Uska rang aur font parent se aana chahiye, aur border, padding, background gayab hone chahiye. `unset` har property ke liye sahi wala chun leta hai:

```css
.words {
  padding: unset;
  border: unset;
  font-family: unset;
  color: unset;
  background-color: unset;
}
```

## Aam galtiyan

- **Rang copy karna.** `rgb(122, 30, 22)` Nani ke card me sahi hai aur baaki har card me galat.
- **Border par `inherit`.** Border apne aap neeche nahi behta, par `inherit` use zabardasti le aata hai. Phir quote ke aas-paas ek doosra dashed dabba ban jaata hai, `.method` ki copy.
- **`.place` par `unset`.** Tirchhapan, phailaav aur capitals neeche behne wali properties hain, isliye yahan `unset` ka matlab `inherit` hai aur kuch nahi badalta.
- **Quote par `all: unset`.** Ye sab kuch saaf kar deta hai, `display` aur `margin` bhi. Quote block nahi rehta aur uski jagah chali jaati hai.

## Poora solution

[[code-tabs]]
