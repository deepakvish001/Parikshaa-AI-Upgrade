## Idea

Cookie batati hai ki **kaun** logged in hai. Wo ye nahi batati ki **button kisne dabaya**. Jab request koi doosra page bheje aur cookie saath chali jaaye, use cross-site request forgery (CSRF) kehte hain. Isliye har badlaav par hum ek doosra sawaal poochte hain: ye kis page ne bheja?

Jawab browser deta hai. `Sec-Fetch-Site` ki chaar values hain:

| Value | Kisne bheja |
|---|---|
| `same-origin` | hamare apne page ne |
| `same-site` | usi site ke doosre host ya port ne |
| `cross-site` | kisi aur site ne |
| `none` | kisi page ne nahi: insaan ne address type kiya ya bookmark khola |

`SameSite=Lax` sirf site ko pehchaanta hai. Isiliye `news.clinic.example` ka form usse nikal gaya.

## Ek-ek kadam

**1. Padhna khula hai.** Kahin ka bhi link page khol sakta hai. Ye tabhi safe hai jab hamara koi GET kuch na badle.

**2. Mobile app.** Khatra us login se hai jo browser **apne aap** jod deta hai. Bearer token wo kabhi nahi jodta, isliye token wali aur bina cookie wali request kisi ka login udhaar nahi leti. Cookie saath aayi, to request baaki sab ki tarah jaanchi jaati hai.

**3. Pehle sabse achha nishaan, phir purana wala.**

```js
if (site !== undefined) return site === "same-origin" || site === "none";
return req.get("Origin") === OUR_ORIGIN;
```

`Origin` na ho to `undefined` milta hai, jo hamare origin ke barabar nahi hai. Isliye "koi nahi batata ki ye kahan se aayi" apne aap `403` par khatam hota hai, alag line ke bina.

**4. Apna origin settings se.** `new URL(SITE_URL).origin` path aur aakhri slash hata deta hai. `Host` me wahi hota hai jo caller ya proxy ne likha, isliye wo saboot nahi hai.

## Aam galtiyan

- **Origin par `startsWith`.** `https://www.clinic.example.other.example` bhi hamari tarah shuru hota hai.
- **Dono header na hon to jaane dena.** Jis guard ko kuch pata nahi, use mana karna chahiye.
- **Kisi bhi `Authorization` par jaanch chhod dena.** Browser `Basic` apne aap jod sakta hai, aur cookie to saath hai hi.
- **Sirf `POST` par pehra,** ya login ko chhod dena. Tab doosra page patient ko kisi aur account me login karwa sakta hai.
- **Sirf `cross-site` ko mana karna.** Yahan jo hua wo `same-site` tha.

`SameSite` ko doosri deewar ki tarah rehne do. Saare routes se pehle ek guard, har route me ek line se zyada safe bhi hai, kyunki naya route use bhool nahi sakta.

## Poora solution

[[code-tabs]]
