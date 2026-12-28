## Idea

Password ke tukke lagane wale ko bahut zyada koshishein chahiye. Har koshish agli ko aur lamba rukwaye, to tukke lagane me saalon lag jaate hain. Par wait galat insaan par nahi padna chahiye. Isliye pehle poochte hain ki **gina kise ja raha hai**: wo browser jise is malik ne pehle use kiya hai, ya baaki sab.

## Ek-ek kadam

**1. Kiski ginti?** Address ki nahi: tukke hazaaron addresses se aa sakte hain. Ginti account se judi hai, aur jaane hue browser ki apni alag hai:

```js
return known && known.account === account ? `browser ${known.browser}` : `strangers at ${account}`;
```

`req.signedCookies.known` tabhi milta hai jab signature hamara ho. Signature bas itna kehta hai "ye humne likha", isse zyada nahi. **Kiske liye** likha, ye andar hai aur use milana zaroori hai, warna jiska bhi yahan account hai wo apni cookie Asha ke account par chala lega.

**2. Kitni der?** Teesri galat koshish par 1 minute, phir dugna, ek upari limit ke saath:

```js
Math.min(2 ** (wrong - 3), 15) * MINUTE
```

Upari limit zaroori hai. Uske bina wait jaldi hi dinon ka ho jaata hai, aur malik ka naya browser kabhi andar nahi aata.

**3. Dekhne se pehle gino.** Password jaanchne me time lagta hai; asli dheeme hash ke saath aur bhi zyada. Galat koshish baad me likhi jaaye, to ek hi pal ki nau koshishein sab saaf ginti dekhti hain aur sabko mauka mil jaata hai. Isliye har koshish ko `await` se **pehle** galat likh do, aur password sahi nikle to ginti hata do. Har ginti ki ek queue bhi achha tareeka hai.

**4. Anjaan emails ke liye bhi wahi.** Agar `429` sirf asli accounts par aaye, to limit khud bata degi ki yahan patient kaun hai. Isliye anjaan emails bhi baaki sab ki tarah gini jaati hain.

**5. Sirf apni ginti mitao.** Asha apne jaane hue browser se login kare, to ajnabiyon ki ginti bani rehti hai. Warna uska har login unhe nayi koshishein de deta.

## Aam galtiyan

- **Account ko lock karna.** Tab jise email pata hai wo malik ko bahar rakh sakta hai.
- **Email ko waise hi milana jaise type hui.** `Asha@…` aur `asha@…` ko teen-teen koshishein mil jaayengi; `accountOf` dono ko ek banata hai.
- **Password dekhne ke baad mana karna.** Tab sahi password par jawab alag hota hai, aur wait kuch nahi bachata.

## Kaam par

Ise *login throttling* kehte hain, *device cookies* ke saath. Ginti saajhe database me rehni chahiye, ek ant ke saath, taaki banayi hui emails memory na bhar dein. Cookie me `Secure` bhi lagta hai. Saath me address ki limit, leak ho chuke passwords ki jaanch, aur sabse achha, ek second factor.

## Poora solution

[[code-tabs]]
