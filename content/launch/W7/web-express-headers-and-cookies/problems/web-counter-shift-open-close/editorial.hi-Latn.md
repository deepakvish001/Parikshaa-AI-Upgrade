## Idea

Cookie sirf ek **chaabi** hai; shift khud server par rehti hai. Chaabi ek lambi random id hai, isliye koi doosre clerk ki chaabi ka andaaza nahi laga sakta. Aur shift server ke paas hai, isliye server use khatam bhi kar sakta hai. Cookie ka har option phir ek sawaal ka jawab hai: chaabi kaun padh sakta hai, wo kahan jaati hai, aur kitni der tak.

## Ek-ek kadam

**1. Dono cookies ke liye ek hi options.**

- `httpOnly`: page ki script cookie nahi padh sakti. Kabhi kisi anjaan ki script hamare page me ghus aaye, tab bhi chaabi nahi le jaa sakti.
- `sameSite: "strict"`: request koi doosri site shuru kare to browser cookie saath nahi bhejta. Kahin aur bana jaal wala page Asha ki shift band nahi kar sakta.
- `secure`: sirf https par, taaki usi Wi-Fi par baitha koi use raaste me na padh le.
- `path` aur `maxAge`: sirf `/counter` ke liye, aur 8 ghante tak, milliseconds me.

`shift` ko upar se `httpOnly: true` milta hai. `clerkName` ko nahi, kyunki page ki script ko "Good morning, Asha Patil" kehna hai.

**2. `secure` jagah dekh kar.**

```js
secure: process.env.NODE_ENV === "production",
```

**3. Naam.** Cookie ki value me space nahi aa sakta. `res.cookie` `Asha%20Patil` likhta hai, aur `cookie-parser` use wapas sahi kar deta hai. Page ki script yahi kaam `decodeURIComponent` se karti hai.

**4. Dono taraf band karo.**

```js
endShift(req.cookies.shift);
res.clearCookie("shift", PLACE);
```

Pehli line shift khatam karti hai, doosri sirf browser ki safaai hai. Hataate waqt `path` wahi chahiye jo set karte waqt tha.

Kaam par log iske liye aksar `express-session` lete hain: wo bhi data server par rakhta hai aur cookie me signed id daalta hai.

## Aam galtiyan

- **Sirf cookies hatana.** Ye bas ek browser se kiya gaya anurodh hai. Id ki copy, kisi saajhe computer ya log se nikli hui, ab bhi counter khol deti hai.
- **Naam `clerkName` se lena.** Ye cookie page padh sakta hai, aur koi bhi likh sakta hai. Namaste ke liye theek, "ye pass kisne becha" ke liye kabhi nahi.
- **Har jagah `secure: true`.** Saade http par browser cookie phenk sakta hai, aur clerk ka login kabhi hota hi nahi.
- **Path ke bina `clearCookie("shift")`.** Ye `/` wali cookie hatata hai, jo hai hi nahi.

## Poora solution

[[code-tabs]]
