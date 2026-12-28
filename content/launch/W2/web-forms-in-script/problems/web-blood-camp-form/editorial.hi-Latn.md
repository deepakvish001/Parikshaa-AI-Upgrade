## Idea

Har baar **saare** fields jaancho, aur ek hi function har field ko poori tarah set kare: message **aur** attribute, galat ho **ya** sahi. Phir isse farak nahi padta ki page pehle kya dikha raha tha.

## Kadam-kadam

**1. Har field ka ek rule.** Rule ko text milta hai aur wo message lautata hai. Khaali text `""` ka matlab hai "ye sahi hai":

```js
weight: (value) => {
  if (value === "") return "Write your weight";
  return Number(value) >= 45 ? "" : "Weight must be 45 kg or more";
},
```

Khaali ki jaanch pehle karo. `Number("")` `0` hai, isliye us line ke bina khaali field ko 45 kg wala message milta.

**2. Dikhao ya hatao.** `check(id)` message likhta hai, khaali ho tab bhi, aur `aria-invalid` lagata ya hatata hai. Page ki CSS usi attribute se border ka rang badalti hai, aur screen reader "invalid" bolta hai. Message bhi padha jaata hai, kyunki HTML ka `aria-describedby` usi ki taraf ishaara karta hai.

**3. Galat fields jama karo.**

```js
const wrong = Object.keys(rules).filter((id) => !check(id));
```

`filter` chaaron ke liye `check` bulata hai, isliye har message likha jaata hai. Rules page ke order me hain, isliye `wrong[0]` pehla galat field hai. Focus usi ko milta hai.

## Aam galtiyan

- **Pehle par ruk jaana.** Khaali form ek hi message dikhata hai, aur sab kuch jaanne ke liye donor ko form chaar baar bhejna padta hai.
- **Loop me `focus()`.** Har call pichhle se focus chheen leta hai, isliye cursor aakhri galat field me pahunchta hai.
- **Sirf messages jodna.** Age sahi karke 40 kar di, par `Write your age` ab bhi laal me khada hai.
- **`trim()` nahi lagaya.** Teen spaces `""` nahi hain, isliye camp ko bina naam ka donor mil jaata hai.

## Poora solution

[[code-tabs]]
