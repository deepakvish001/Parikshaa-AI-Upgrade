## Idea

Chitthi ek chhota sa test hai: jo is mailbox ko padh sakta hai, wahi hamari likhi cheez wapas la sakta hai. Test ka matlab tabhi hai jab **token tak pahunchne ka koi doosra raasta na ho**. Purane code me teen aur raaste the: use gin lo, chitthi ka link kahin aur mudwa do, ya kisi program se use khulwa do.

## Ek-ek kadam

**1. Aisa token jiska andaza na lage.** Patient ka number hi token tha, to patient 8 seedhe 7 aur 9 try kar sakta tha. System ke apne random source se 32 bytes lo:

```js
const token = randomBytes(32).toString("base64url");
```

Ye 43 characters hain, aur `base64url` ko address me alag se encode nahi karna padta. `Math.random()` secrets ke liye bana hi nahi hai: uski agli values pichli values se nikaali ja sakti hain.

**2. Address settings se.** `Host` header wahi likhta hai jo request bhejta hai. Link usse bana, to koi ajnabi aapke email aur apne host ke saath sign up kar sakta hai. Phir aapko clinic ki asli chitthi milti hai, jiska link token us tak pahuncha deta hai. Ise *Host header poisoning* kehte hain. `process.env.SITE_URL` sirf hum chunte hain.

**3. Kholna confirm karna nahi hai.** Kai mail program chitthi dikhane se pehle har link khol kar dekhte hain ki khatra to nahi. `GET` se kuch badalna nahi chahiye, isliye wo sirf page bhejta hai. Page ka button `POST` bhejta hai.

**4. Ek baar, aur sirf apna patient.** Patient ko **token se** dhoondho, phir token hata do:

```js
await updatePatient(patient.id, { confirmed: true, token: null });
```

Ab confirmed patient ke paas `null` hai. `{"token": null}` wali request use dhoondh legi, isliye pehle poochho ki token text hai bhi ya nahi.

## Aam galtiyan

- **`Host` ki jagah `X-Forwarded-Host` par bharosa.** Use bhi bhejne wala likh sakta hai.
- **Token ko jawab me lauta dena** "taaki testing aasaan ho". Phir mailbox ki zaroorat hi nahi rehti.
- **Confirm sirf page par poochhna.** Booking ko server khud mana kare, `403` se.

Yahan token jaisa hai waisa hi rakha hai aur uska koi ant nahi hai. Agle problem me dono badalte hain, kyunki wahan link zyada nuksaan kar sakta hai. Kaam par chitthi ek mail service bhejti hai; baaki sab yahi hai.

## Poora solution

[[code-tabs]]
