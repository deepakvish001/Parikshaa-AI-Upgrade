## Idea

Login do jagah rehta hai. Browser ke paas ek cookie hoti hai jisme id hai, aur server ke paas ek list jo batati hai ki wo id kiski hai. Logout ko **dono** khatam karne hote hain.

Browser wala hissa sirf imaandaar person ki suvidha hai. Jisne cookie copy ki hai wo browser se nahi poochta: wo id khud bhejta hai, kisi bhi program se. Yeh id ab khatam hai, aisa sirf server keh sakta hai.

## Ek-ek kadam

**1. Cookie ko protection do.** Har word ek darwaza band karta hai:

- `HttpOnly`: page ki scripts ise padh nahi saktin, isliye koi buri script ise bahar nahi bhej sakti.
- `Secure`: yeh sirf HTTPS par chalti hai, isliye usi Wi-Fi par baitha koi ise nahi padh paata.
- `SameSite=Lax`: kisi doosri site ka form iske saath notice nahi daal sakta.
- `Path=/` aur koi `Domain` nahi: yeh is host ke har page par jaati hai, aur kisi doosre host par nahi.

**2. Login ko server par khatam karo.** Ek line kaafi hai:

```js
sessions.delete(req.cookies.sid);
```

Agar id anjaan hai, ya cookie hai hi nahi, to `delete` kuch nahi karta. Isliye `204` har haal me sahi hai, aur anjaan aadmi ko isse kuch pata nahi chalta.

**3. Cookie wapas lo.** Browser cookie ko uske naam, domain aur **path** se pehchaanta hai. Yahan logout ka page `/desk/logout` hai. Bina `Path` wali line `/desk` ki cookie ki baat karti hai, aur asli cookie, jo `/` ki hai, wahin rehti hai. Isliye options ek constant me rakho aur dono baar wahi use karo. `clearCookie` uske saath past ki ek date jod deta hai.

## Aam galtiyan

- **Sirf `clearCookie`.** Page par logout dikhta hai, aur copy ki hui id ab bhi notice daalti hai.
- **`sessions.clear()`.** Akele test karo to pass ho jaata hai. Do log hon, to ek ke logout se sab bahar ho jaate hain.
- **`GET` se logout.** Tab kisi doosre page ki ek picture bhi aapko logout kar sakti hai. Jo kaam kuch badalta hai wo `POST` hota hai.

Kaam par log aksar `express-session` use karte hain, jisme `req.session.destroy()` server wala hissa hai, aur list Redis ya database me rakhte hain. Asli server un logins ko bhi khatam karta hai jo kuch der se use nahi hue, un logon ke liye jo logout karna bhool jaate hain.

## Poora solution

[[code-tabs]]
