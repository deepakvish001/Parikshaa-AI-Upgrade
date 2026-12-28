## Idea

Sawaal ke neeche khulne wala jawab JavaScript ka kaam lagta hai. Browser ye pehle se kar sakta hai. `<details>` ek box hai jo khulta aur band hota hai, aur `<summary>` wo line hai jo hamesha dikhti hai. Click, Enter, Space, aur screen reader ke liye "expanded" ya "collapsed" shabd, sab iske saath aate hain.

## Kadam-kadam

**1. Har sawaal ka ek box.** `<summary>` pehle aata hai. Uske baad `</details>` tak jo kuch hai wo jawab hai:

```html
<details>
  <summary>What should I bring?</summary>
  <ul>
    <li>Your ticket or its PNR number</li>
    …
  </ul>
</details>
```

Jawab me paragraph, list, table ya tasveer, kuch bhi ho sakta hai.

**2. Pehla khula rakho.** `open` attribute kehta hai ki box shuru se khula hai:

```html
<details open>
```

Ye **boolean attribute** hai: likha hai to haan, nahi likha to nahi. Koi click kare to browser ise khud lagata aur hatata hai.

**3. Poochho ki kya chhup sakta hai.** Price ke liye band jawab achhi jagah hai. "Call 139 now" ke liye buri jagah hai. Jiska bachcha kho gaya ho wo madad dhoondhne ke liye chaar box nahi kholega. Isliye laal line aakhri `</details>` ke baad rehti hai.

## Aam galtiyan

- **`open="false"`.** Attribute likha hai, isliye box khula hai. Band rakhna ho to ye shabd likho hi mat.
- **Box me sirf sawaal.** `<details>` bahut jaldi band ho jaata hai, kholne ko kuch bachta nahi, aur jawab page par hi rehte hain.
- **Chaaron par ek hi `name`.** Tab browser unme se ek hi khula rakhta hai. Ye kaam ka ho sakta hai, par yahan log do jawab saath padhna chahte hain.
- **Zaroori line aakhri box ke andar.** Box khula ho to aapki screen par sab sahi lagta hai. Jaanchne ke liye ek baar saare box band karo.

## Poora solution

[[code-tabs]]
