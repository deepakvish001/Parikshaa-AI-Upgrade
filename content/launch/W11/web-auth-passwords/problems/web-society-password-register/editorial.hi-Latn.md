## Idea

Us chor ki socho jiske paas register pahunch chuka hai. Hash tez ho aur salt na ho to uska kaam aasaan hai: aam passwords ki lambi list ka hash ek baar bana lo, phir ek jaise text dhoondho. Ek graphics card aise arbon hash ek second me bana leta hai, aur ek jaise password wale sab log ek saath pakde jaate hain.

Do cheezein ye khel bigaad deti hain. **Salt** har text ko alag kar deta hai, isliye har resident par alag se hamla karna padta hai. **Dheema hash** har andaaze ki keemat time aur memory me leta hai.

## Ek-ek kadam

**1. Har call par ek salt.**

```js
const salt = randomBytes(16);
```

Ye line function ke andar hai. Bahar hoti to file load hote waqt bas ek baar chalti, aur sab residents ka salt ek hi hota. Salt `randomBytes` se aana chahiye, `Math.random`, flat number ya ginti se nahi: jo salt pehle se pata chal sake, uska kaam chor chori se pehle hi kar leta hai. Salt khud koi secret nahi hai, wo hash ke paas hi rakha jaata hai.

**2. Dheema hash.** `scrypt` ko password, salt, bytes ki ginti aur options dete hain. Wo callback se kaam karta hai; `promisify` use promise bana deta hai jise aap `await` kar sakte ho.

**3. Likh do ki kaise bana.** Numbers text me jaate hain. Agle saal society cost badhaye, tab bhi purane text khud batayenge ki unhe kaise check karna hai.

**4. Gate ko mat roko.** Node aapka JavaScript ek hi thread par chalata hai. `scryptSync` us thread ko tab tak pakde rakhta hai jab tak hash na ban jaaye, aur utni der kisi aur request ka jawab nahi jaata. `scrypt` ye kaam doosre thread par karta hai. Asli cost par ek hash second ka achha khaasa hissa le leta hai, isliye ye chhoti baat nahi hai.

## Aam galtiyan

- **`scryptSync` ke aage `async` lagana.** `async` word kisi kaam ko doosre thread par nahi bhejta. Gate ki ginti 0 hi rehti hai.
- **Salt ko text ki tarah milana, par bytes ki tarah rakhna.** Login par `scrypt` ko wahi bytes milne chahiye, warna koi andar nahi aa paayega.
- **SHA-256 ke saath salt.** Text to alag ho jaate hain, par andaaza lagana phir bhi lagbhag muft hai.

Asli server `2 ** 17` ki cost leta hai, 8 aur 1 ke saath, jise Node ke 32 MiB se bada `maxmem` chahiye. Package use kar sakte ho to aaj pehli pasand Argon2id hai. Asli server apne records database me bhi rakhta hai.

## Poora solution

[[code-tabs]]
