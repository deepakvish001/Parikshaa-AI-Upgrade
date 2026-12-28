## Idea

Browser page ko doosre origin par request bhejne deta hai, par jawab **padhne** tab tak nahi deta jab tak jawab khud ijaazat na de. Is niyam ka naam same-origin policy hai, aur jo header ise kholta hai wo **CORS** (Cross-Origin Resource Sharing) ka hissa hai. To kaam chhota hai: dekho kaun pooch raha hai, apni list se milao, aur ek header jodo ya mat jodo.

Origin yaani scheme, host aur port. `http://gupta-chemist.example`, `https://gupta-chemist.example` aur `https://gupta-chemist.example:8443` teen alag origin hain.

## Ek-ek kadam

**1. Poora text milao.** Browser origin ko hamesha ek hi tarah likhta hai, isliye seedhi barabari kaafi hai:

```js
if (ALLOWED.includes(origin)) res.set("Access-Control-Allow-Origin", origin);
```

Is header me ek hi origin aata hai, list nahi. Isliye hum wahi wapas bhejte hain jisne poocha, aur wo bhi apni list me milne ke baad hi.

**2. Batao ki jawab badalta hai.** `res.vary("Origin")` `if` se pehle hai. Maan lo cache ne wo jawab rakh liya jo kisi anjaan page ko mila tha. `Vary` ke bina wo wahi copy, jisme ijaazat nahi hai, chemist ke page ko bhi de sakta hai.

**3. Hamesha aage badho.** `next()` sabke liye chalta hai. Anjaan page ko kaun rokta hai? Uska browser, hamara server nahi.

## Ye taala nahi hai

Koi bhi program browser ke bina pooch sakta hai, ya `Origin` me jo chahe likh sakta hai. CORS sirf ye tay karta hai ki visitor ke browser me kaunse **page** jawab padh sakte hain. Khaali slot koi raaz nahi, isliye yahan ye theek hai. Private data ko login bhi chahiye.

## Aam galtiyan

- **Jo aaya wahi wapas bhej dena.** Dikhta savdhaani jaisa hai, par ye duniya ki har site ko ijaazat hai.
- **Text par `startsWith` ya `includes`.** Kisi aur site ka naam hamare naam se shuru ho sakta hai: `https://gupta-chemist.example.other.example`.
- **Sirf host milana.** Tab `http` wala page bhi chemist maana jaata hai, jise usi Wi-Fi par baitha koi bhi badal sakta hai.
- **`null` ko ijaazat dena.** Bahut se alag-alag page yahi bhejte hain, jaise disk se kholi hui file. Ye kisi ka naam nahi hai.
- **`403` dena.** Isse kuch bachta nahi.

`Access-Control-Allow-Origin: *` us data ke liye sahi hai jise har site dikha sakti hai. Yahan clinic ko list chahiye thi. Kaam par log aksar `cors` package lete hain, aur use bhi yahi list chahiye.

## Poora solution

[[code-tabs]]
