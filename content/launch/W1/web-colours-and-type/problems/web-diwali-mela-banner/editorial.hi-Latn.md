## Idea

Har background picture ke liye teen sawaal hain: **wo kitni badi hai, kahan khadi hai, aur kitni baar hai?** Bada scene aur chhota toran inke ulte jawab dete hain. Beech ka shade bhi ek picture hai, jise browser khud banata hai.

## Kadam-kadam

**1. Scene box ko bharta hai.**

```css
.banner {
  background-image: url("mela.svg");
  background-repeat: no-repeat;
  background-position: center bottom;
  background-size: cover;
}
```

`cover` picture ko uski apni shakal me bada ya chhota karta hai, jab tak box ka koi hissa khaali na rahe. Box ki shakal picture se lagbhag hamesha alag hoti hai, isliye kuch to katta hai. Kya kate, ye `background-position` tay karta hai. `bottom` diyon ko saamne rakhta hai, aur keemat aasman deta hai.

**2. Shade shabdon ko padhne layak banata hai.** Chamakte aasman par safed shabd mushkil se padhe jaate hain. Hum sirf unke peeche ka hissa gehra karte hain:

```css
.shade {
  background-image: linear-gradient(to bottom, rgb(24 10 48 / 90%), rgb(24 10 48 / 0%));
}
```

Dono sire ek hi rang ke hain. Sirf aar-paar dikhne wala hissa badalta hai, isliye andhera dheere se mit jaata hai aur diye chamakte rehte hain.

**3. Toran ek tile hai.** Yahan picture ko chhota rehna hai aur dohrana hai:

```css
.programme {
  background-image: url("toran.svg");
  background-repeat: repeat-x;
  background-size: 48px 48px;
}
```

`repeat-x` sirf side me dohrata hai. Iske bina patte programme ke peeche bhi latakte.

## Kya ek hi box sab kar sakta hai?

Haan. Ek background me comma lagakar kai layers ho sakti hain, aur **pehli wali sabse upar hoti hai**. `.banner` par `linear-gradient(…), url("mela.svg")` waisa hi dikhega. Agar picture pehle likhi, to wo gradient ko chhupa degi.

## Aam galtiyan

- **`background-size: 100% 100%`.** Box bhar jaata hai, par bada jhoola ande jaisa ho jaata hai.
- **Sirf `center`.** Chaudi screen par picture upar aur neeche dono taraf se katti hai, aur diye chale jaate hain.
- **Rang ke baad `background` shorthand.** Wo background ka har hissa set karta hai. Jiska naam nahi liya wo apni pehli value par laut jaata hai, isliye diya hua rang chala jaata hai. Picture load hone tak safed shabd halke page par khade rehte hain. Shorthand me rang bhi likho, ya alag alag properties likho.
- **Gradient ulti taraf.** `to bottom` us side ka naam hai jahan wo khatam hota hai.

## Poora solution

[[code-tabs]]
