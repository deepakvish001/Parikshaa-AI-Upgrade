## Idea

Bina style sheet ke `<strong>` aur `<b>` dono mote dikhte hain, aur `<em>` aur `<i>` dono tirchhe. Phir chaar tag kyun? Kyunki do me **matlab** hai aur do sirf **dikhawa** hain. Dikhna badal jaaye tab bhi matlab bachta hai: naye style me, ya us program me jo page ko bol kar padhta hai.

| Tag | Wo kya kehta hai |
|---|---|
| `<strong>` | zaroori, gambhir ya turant |
| `<em>` | awaaz ka zor yahan |
| `<b>` | yahan dekho, par ye zyada zaroori nahi |
| `<i>` | alag tarah ka text: title, doosri bhasha |

## Kadam-kadam

**1. Exam kis baat se jaata hai?** Gate aur phone. Sirf ye do `<strong>` hain. Hamara style inhe laal karta hai, aur ye isliye dikhte hain kyunki baaki sab shaant hai.

**2. Awaaz ka zor kahan hai?** Zor hatao to sentence ka matlab badal jaata hai:

```html
<p>Write <em>your</em> roll number on it.</p>
<p>Write your <em>roll number</em> on it.</p>
```

Pehla kehta hai: dost ka nahi. Doosra kehta hai: apna naam nahi. Yahi `<em>` ka kaam hai.

**3. Baaki naam aur naye shabd hain.** `BluePoint` aur `OMR sheet` ko `<b>`. Novel aur Latin shabdon ko `<i>`. Inhe bol kar padho: awaaz seedhi rehti hai.

## Aam galtiyan

- **Chetavni ke liye `<b>`.** Aaj sahi dikhta hai, par page me kuch nahi kehta ki ye baat zaroori hai.
- **Zor wale shabd par `<i>`, ya kitaab par `<em>`.** Dikhte ek jaise hain, par awaaz ki baat sirf ek karta hai.
- **Har cheez par `<strong>`.** Aath cheezein zaroori hon to koi bhi zaroori nahi.
- **Title ke liye in chaaron me se koi.** Title heading hota hai, `<h2>` ya `<h3>`.

## Jab shak ho

Poochho ki style hat jaaye to kya kho jaata hai. Agar chetavni ya zor kho jaata hai, to `<strong>` ya `<em>` lo.

## Poora solution

[[code-tabs]]
