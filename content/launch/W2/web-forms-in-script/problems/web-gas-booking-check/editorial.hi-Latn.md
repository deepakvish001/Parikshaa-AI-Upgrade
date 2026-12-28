## Idea

Shikayat **der se** karo aur maafi **jaldi** do. Message tab aata hai jab insaan field ka kaam khatam kar chuka ho, aur usi key par jaata hai jo galti sudhaar de. Isliye teen events ke teen alag kaam hain, aur teeno ek hi function `show` se field ko taaza karte hain.

## Kadam-kadam

**1. Field chhodna.** `blur` tab aata hai jab focus wahan se jaata hai:

```js
field.addEventListener("blur", () => {
  if (field.value !== "") show(field);
});
```

Khaali field chup rehta hai. Ho sakta hai insaan Tab se bas guzar raha ho.

**2. Har key.**

```js
field.addEventListener("input", () => {
  if (errorOf(field).textContent !== "") show(field);
});
```

Page khud yaaddaasht hai: message hai to use sach rakho. Field sahi hote hi `show` line khaali kar deta hai, aur agli key se field phir chup hai. Yahi rule 4 hai, bina kisi extra code ke.

**3. Bhejna.** `fields.filter((field) => !show(field))` dono fields ko naye sire se jaanchta hai. List ka pehla field focus paata hai.

CSS messages ke liye jagah pehle se rakhti hai. Warna `blur` par aaya message click ke beech me button ko neeche dhakel deta hai, aur click button se chook sakta hai.

## Aam galtiyan

- **Har key par `show`.** Pehle digit ke baad hi page kehta hai `10 digits needed, you have 1`. Sach hai, par rukha hai.
- **Sirf `blur`.** Dasva digit aa chuka hai, aur message ab bhi 9 keh raha hai.
- **Submit par page par bharosa.** Jo fields chhue nahi gaye unka message hai hi nahi, isliye khaali form book ho jaata hai.
- **Flag jo kabhi reset nahi hota.** "Ek baar galat tha" yaad rakha, to sudhaar ke baad ek extra digit par hi message turant laut aata hai.

## Poora solution

[[code-tabs]]
