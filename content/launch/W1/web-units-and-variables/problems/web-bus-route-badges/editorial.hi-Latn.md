## Idea

Number, line aur link ko ye jaanne ki zaroorat nahi ki wo kis route ke hain. Wo bas poochte hain: **yahan `--route` kya hai?** Jawab unke aas-paas ke sabse nazdeeki element se aata hai jisne use set kiya hai.

## Kadam-kadam

**1. Naam wali value.** Do dash se shuru hone wali property hamari apni hoti hai. Browser uska kuch nahi karta, bas value yaad rakhta hai aur andar ki har cheez tak pahunchata hai:

```css
:root { --route: #3d4a5c; }
```

`:root` matlab `<html>` element, isliye shuru me poore page ka yahi colour hai. School special ko aur kuch nahi chahiye.

**2. Hisse use padhte hain.** `var(--route)` ka matlab hai "jo value yahan chal rahi hai":

```css
.number { background-color: var(--route); }
.stripe { background-color: var(--route); }
.link { color: var(--route); }
```

In teen rules me kisi route ka naam nahi hai. Naya route aane par inhe chhoona nahi padega.

**3. Page ka ek hissa kuch aur kehta hai.** Class usi naam ko dobara set karti hai, aur andar ki har cheez ko nayi value milti hai:

```css
.route-12 { --route: #0b6b4f; }
.route-7 { --route: #b3261e; }
```

**4. Route ke andar route.** Connection route 12 me hai aur uski class `.route-7` hai. Wo apne liye `--route` set karti hai, aur uske number aur link section se zyada uske paas hain. Connection ke neeche wala link uske bahar hai, isliye green hi rehta hai. Jo sabse paas hai wahi jeetta hai; rules ka order matter nahi karta.

**5. Button kyun kaam karta hai.** Script route 7 ke elements par sirf ek value badalti hai. Use numbers, lines ya links ka kuch pata nahi, phir bhi sab saath badalte hain.

## Aam galtiyan

- **Har route ke har hisse ke liye rule.** Tab wahi teen colours nau jagah likhe hote hain, aur naya paint har jagah pahunchana padta hai. Aur route 7 ke andar wale 12 par `.route-7 .number` aur `.route-12 .number` dono barabar taakat se lagte hain, isliye baad wala rule jeetta hai, paas wala route nahi.
- **Selector me `.route.route-7`.** Isse sirf bade sections milte hain. Connection aas-paas ka colour hi rakhti hai.
- **`:root` par `--link: var(--route)`.** Uska hisaab wahin ho jaata hai, page ke colour ke saath, aur bana-banaya colour andar jaata hai. `var(--route)` wahin padho jahan colour lagana hai.
- **Page ke liye koi value nahi.** Tab school special ke paas `--route` hai hi nahi: background transparent ho jaata hai, aur white number white card par gayab.

## Poora solution

[[code-tabs]]
