## Idea

Jab page doosre origin se `credentials: "include"` ke saath poochta hai, browser cookie saath bhejta hai. Tab jawab me kisi ek insaan ka private data ho sakta hai, isliye browser ko saaf haan chahiye: **bilkul wahi origin** aur `Access-Control-Allow-Credentials: true`. Yahan `*` ka matlab na hai.

Jaise hi jawab har origin ke liye alag hone lage, raaste ke har cache ko ye pata hona chahiye. Yahi kaam `Vary` ka hai.

## Ek-ek kadam

**1. Khula darwaza.** `/hours` sabke liye ek jaisa hai aur login nahi maangta. `*` sahi hai, aur credentials ka yahan koi kaam nahi.

**2. List wala darwaza.** Origin ko `FRONTS` me poora ka poora dhoondho. Mil jaaye tabhi use wapas bhejo, credentials wale header ke saath.

**3. `Vary`, `if` se pehle.**

```js
res.vary("Origin");
```

Maan lo ek monitoring program sabse pehle `/doctors` maangta hai, bina `Origin` ke. Uske jawab me ijaazat nahi hai. `Vary` me `Origin` na ho to cache yahi copy hamare fronts ko deta hai, aur copy purani hone tak dono khaali rehte hain. Isliye **bina ijaazat** wale jawab ko bhi ye line chahiye.

**4. Jodo, badlo mat.** Bhasha wala step `Vary` me `Accept-Language` pehle hi daal chuka hai. `res.vary` list me ek naam jodta hai. `res.set("Vary", "Origin")` list mita deta hai, aur Hindi padhne wale ko English copy milti hai.

## Jo kabhi nahi hona chahiye

Jo bhi origin pooche use hi credentials ke saath wapas bhej do, to koi bhi site un logon ki list padh sakti hai jo logged in hain, jahan bhi unka browser cookie bhejta hai. Yahan poori suraksha bas poore-poore origins ki ek chhoti list hai.

Aur CORS login ki jagah nahi leta. `/appointments` ab bhi cookie dekhta hai, aur uska `private, no-store` use shared cache se bahar rakhta hai.

## Aam galtiyan

- **`*` aur credentials saath me.** Browser mana kar deta hai, aur uska console yahi batata hai.
- **`Vary` sirf list wale origin ke liye.** Jo test front se shuru hota hai usme ye chal jaata hai.
- **Credentials wala header sabko.** Ise sirf ijaazat ke saath do.
- **`clinic.example` par khatam hone wale har naam ko ijaazat.** `other-clinic.example` bhi aise hi khatam hota hai.

Dono fronts aur API ek hi **site** hain, isliye `SameSite=Lax` wali cookie unke beech jaati hai. Bilkul alag domain wale front ko wo nahi milti.

## Poora solution

[[code-tabs]]
