## Idea

Rakhe hue text me wo sab hai jo hash ko **dobara** banane ke liye chahiye: kism, teen numbers aur salt. Likhe hue password ko usi raaste se le jao, aur dekho ki wahi 32 bytes bante hain ya nahi.

Ajeeb lag sakta hai ki cost aur salt hash ke paas khule pade hain. Ye secret nahi hain. Salt ka kaam bas itna hai ki ek jaise password wale do guards ke hash alag hon, taaki pehle se bani ek list sabko na khol de. Cost har andaaze ko dheema karti hai. Jis chor ke paas file hai use har andaaze aur har guard ke liye ye keemat deni padti hai. SHA-256 jaise tez hash par ek graphics card ek second me arbon passwords try kar leta hai.

## Ek-ek kadam

**1. Numbers text se padho.** Society saalon me apni cost badhati hai, aur purane records waise hi rehte hain. Numbers code me fix kar doge to aadhe guards login nahi kar paayenge.

**2. Bharosa karne se pehle dekho.**

```js
if (parts.length !== 6 || parts[0] !== "scrypt") return false;
```

**3. Hamesha 32 bytes maango.** Maan lo aap `hash.length` bytes maangte ho aur hash gayab hai. Tab `scrypt` 0 bytes deta hai, rakhe hue hash me bhi 0 bytes hain, aur dono barabar nikalte hain. Us badge par har password chal jaata hai.

**4. `timingSafeEqual` se compare karo.** `===` pehle alag letter par ruk sakta hai, isliye uska time bata deta hai ki kitna sahi tha. `timingSafeEqual` utna hi time leta hai, farq kahin bhi ho. Length alag ho to wo error deta hai, isliye length pehle dekho.

**5. Gire bina mana karo.** Cost 2 ki power na ho to `scrypt` error deta hai. Ye bas ek kharab record hai: `false` do, aur wajah log me likho, password kabhi nahi.

## Aam galtiyan

- **Rakhe hue text ko hi password maan lena.** Phir wo file passwords ki list ban jaati hai.
- **Chup rehne wala `catch`.** Node `scrypt` ko 32 MiB deta hai, jab tak aap `maxmem` na badhao. Asli cost `2 ** 17` ko isse zyada chahiye, to har sahi password mana ho jaayega aur kisi ko wajah pata nahi chalegi.
- **`scrypt` par `await` bhoolna**: aap promise ko compare karoge.

Kaam par log package ka Argon2id use karte hain, jiska check function ye saare kadam khud karta hai. Asli server guards ko database me rakhta hai aur ye bhi limit karta hai ki koi kitni baar try kare.

## Poora solution

[[code-tabs]]
