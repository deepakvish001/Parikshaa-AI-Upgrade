## Idea

Locked tab row me rehna chahiye: Farida dekh sakti hai ki result hai aur aayega. Par wo khulna nahi chahiye, aur jo key us par ruk jaaye wo aage ka raasta band kar degi. Isliye har click aur har key ko poochhna hai ki **abhi kaun se tabs khul sakte hain**. Office ye jawab kabhi bhi badal sakta hai, isliye page ki shuruaat ka jawab kisi kaam ka nahi.

## Kadam-kadam

**1. Tab se hi poochho.**

```js
const isOut = (tab) => tab.getAttribute("aria-disabled") !== "true";
```

`"true"` se milao. Office `"false"` likhta hai, yaani publish ke baad bhi attribute wahin hai.

**2. Click ke do jawab hain.** Aam tab khulta hai. Locked tab sab kuch waisa hi chhodta hai aur `#hint` me wajah batata hai. Asli `disabled` attribute yahan nahi chalega: aisa button click sunta hi nahi, to kuch samjha bhi nahi paata.

**3. Tab tak chalo jab tak nikla hua tab na mile.**

```js
function find(at, step) {
  let place = (at + tabs.length) % tabs.length;
  while (!isOut(tabs[place])) place = (place + step + tabs.length) % tabs.length;
  return tabs[place];
}
```

`step` 1 hai ya -1. Ye `while` hai, `if` nahi, kyunki do locked tabs saath-saath ho sakte hain, jaise `Sem 3` aur `Sem 4`. `%` chaal ko kinaron se ghuma deta hai, aur wahan `Overall` bhi locked hai.

**4. Chaaron keys yahi chaal chalti hain.** Bas shuruaat aur disha alag hai:

```js
if (key === "ArrowRight") return find(at + 1, 1);
if (key === "ArrowLeft") return find(at - 1, -1);
if (key === "Home") return find(0, 1);
if (key === "End") return find(tabs.length - 1, -1);
```

`at` **saare** tabs me jagah hai. Isliye ginti tab bhi sahi hai jab click ke baad focus kisi locked tab par ho.

## Aam galtiyan

- **Khule tabs ki list ek hi baar banana.** File ke upar `tabs.filter(isOut)` tab tak chalta hai jab tak office kuch publish na kare. Phir click naya tab kholta hai, par koi key us tak nahi pahunchti.
- **Sirf ek tab ke upar se nikalna.** Jis row me ek hi locked tab ho wo sahi lagti hai, aur agli row toot jaati hai.
- **`Home` ko `tabs[0]` maanna.** Yahan pehla tab locked hai, to Home aisa result khol deta hai jo nikla nahi.
- **Pehle filter, phir focus wale tab ko dhoondhna.** Locked tab filter ki hui list me nahi hai, isliye `indexOf` -1 deta hai aur arrows galat jagah se shuru hote hain.

## Poora solution

[[code-tabs]]
