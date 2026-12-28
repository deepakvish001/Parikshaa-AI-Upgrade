## Idea

Message do tarah se bahar ka hai: kisi ne use bheja, aur wo hamare server ko batata hai ki kahan jaana hai. Isliye do sawaal hain. **Kya ye lab se hai?** Iska jawab signature deta hai. **Kya hum wahan ja sakte hain?** Iska jawab hamari apni list deti hai, sign kiye hue message ke liye bhi, kyunki galti lab se bhi ho sakti hai.

## Ek-ek kadam

**1. Jo secret bahar gaya, wo khatam.** Use code se hatana kaafi nahi: repository ki history me wo rehta hai. Naya secret tay karna padta hai, aur purana **turant** mana hota hai. Soch-samajh kar kiya badlav alag hai: kuch din dono `LAB_SECRETS` me rehte hain, lab naye se sign karna shuru karti hai, phir purana hat jaata hai.

**2. Jo aaya, usi ko sign karo.** `JSON.stringify(JSON.parse(body))` aur body me ek space ka bhi fark ho, to signature poora alag. Isliye HMAC `rawBody` leta hai.

**3. Khaali list kisi par bharosa nahi karti.** `"".split(",")` deta hai `[""]`. `filter` na ho to ye aisa secret hai jo sabko pata hai: khaali text.

**4. Address ko `URL` se padho, phir poore hisse milao.**

```js
url.protocol === "https:" && hosts.includes(url.hostname) && url.port === ""
```

`startsWith("https://files.lab.example")` ko `https://files.lab.example.pharmacy.example` bhi pasand hai. Aur `@` se pehle ka hissa user ka naam hai, host nahi.

**5. Har redirect ek naya address hai.** Pehla address lab ka ho sakta hai, aur uska `location` phir bhi hamari building ke andar le ja sakta hai. Isliye `allowed` loop ke andar hai, har `get` se pehle. Uska doosra argument chhote address ko poora bana deta hai.

Server ko aisi jagah bhejna jahan sirf server pahunch sakta hai, **SSRF** (server-side request forgery) kehlata hai.

## Aam galtiyan

- **Sirf pehla address dekhna.** `fetch` khud redirect ke peeche jaata hai; kaam par `redirect: "manual"` likho.
- **Mana kiye hue hosts ki list.** Har machine ke bahut se naam aur number hote hain. Ye likho ki kya chalega.
- **`===` se milana.** `timingSafeEqual` ka waqt ye nahi batata ki kitna sahi tha, par use barabar lambai chahiye.

Kaam par naam ke peeche ka number (DNS) bhi dekho: allowed naam kisi private address par nahi le jaana chahiye, aur connection usi number se ho jise tumne jaancha. Waqt aur size ki limit bhi lagao.

## Peeche mudkar

Saat problems, ek aadat. Jo andar aata hai us par kabhi bharosa mat karo: text, naam, key, address. Buri cheezon ki list mat banao; likho ki kya chalega. Aur doosri deewar banao, kyunki ek din pehli me chhed nikal hi aayega.

## Poora solution

[[code-tabs]]
