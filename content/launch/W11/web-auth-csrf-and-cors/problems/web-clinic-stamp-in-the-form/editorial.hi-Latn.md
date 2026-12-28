## Idea

Cookie apne aap saath chali jaati hai, isliye wo ye nahi dikha sakti ki patient ye chahta tha. Stamp dikha sakta hai: wo sirf hamare page me hota hai, aur doosri site hamara page padh nahi sakti. Iska aam naam **CSRF token** hai, aur ise session ke saath rakhne ke is tareeke ko *synchronizer token* pattern kehte hain.

## Ek-ek kadam

**1. Har session ka ek stamp.**

```js
session.stamp ??= randomBytes(32).toString("base64url");
```

`??=` ise ek hi baar banata hai, isliye har tab me wahi dikhta hai. `logIn` naya session object shuru karta hai, aur login se pehle ka stamp purane session ke saath chala jaata hai.

**2. Bina gire milao.** `timingSafeEqual` utna hi waqt leta hai, fark kahin bhi ho, isliye waqt se kuch pata nahi chalta. Par dono ki lambai **bytes me** barabar na ho to wo throw karta hai. Isliye pehle dono ko `Buffer` banao, phir unki lambai milao. Jo field do baar bheja jaaye wo list bankar aata hai; use `typeof sent !== "string"` rokta hai.

**3. Saare form ek hi function banata hai.** `show` stamp aur likhi hui cheez jodta hai. Galat pin ke baad wale form ko bhi stamp milta hai, warna doosri koshish fail ho jaati.

**4. Har POST se pehle ek middleware.** `stamped(noteForm)` wahi form dekar mana karta hai. Ho sakta hai patient das minute se likh raha ho; khaali "Forbidden" wo sab phenk deta.

## Login par bhi kyun?

Stamp na ho to doosra page browser ko **apne** kisi account me login kar sakta hai. Patient ko kuch pata nahi chalta, wo apni sehat ke baare me note likhti hai, aur wo kisi anjaan ke paas pahunch jaata hai.

## Ek aur achha tareeka

Stamp ko hisaab se bhi nikaal sakte ho: session id ka HMAC, aisi key se jo sirf server ko pata hai. Tab kuch rakhna nahi padta.

## Aam galtiyan

- **Sirf ye dekhna ki stamp hai ya nahi.** Koi bhi kuch text bhej sakta hai.
- **Poore server ka ek stamp.** Jo hamara login page khole uske paas wo hai.
- **Har page ke liye naya stamp, aur pichla bhool jaana.** Do me se pehla tab band ho jaata hai.
- **Address se stamp lena.** Address log me aur history me reh jaate hain.

Bahut se frameworks ye kaam khud kar dete hain. Pichle problem ka `Sec-Fetch-Site` wala guard stamp nahi maangta, aur aaj bahut si sites ke liye kaafi hai; stamp wahan bhi bachata hai jahan browser dono me se koi header nahi bhejta. `SameSite` dono haal me laga rehta hai.

## Poora solution

[[code-tabs]]
