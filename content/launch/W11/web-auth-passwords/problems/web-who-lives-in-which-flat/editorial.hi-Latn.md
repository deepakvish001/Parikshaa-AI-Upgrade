## Idea

Login ek hi sawaal ka jawab deta hai: kya ye insaan andar aa sakta hai? Jab jawab "nahi" ho, to wajah nahi batani chahiye. "Hum is email ko nahi jaante" ajnabi ko batata hai ki kaun yahan **nahi** hai, aur isliye ye bhi ki kaun hai. Housing society me to band account khaali flat ka pata de deta hai.

Fark teen jagah se bahar nikalta hai: shabdon se, waqt se, aur log se.

## Ek-ek kadam

**1. Ek hi jawab.** Anjaan email, galat password, band account: teeno case ek `if` me rakho, ek `return` ke saath. Ek hi jawab ki teen copies jaldi alag ho jaati hain, jab koi unme se ek ko "behtar" kar deta hai.

**2. Barabar kaam.** Agar anjaan email par turant jawab de doge, to wo jawab bahut pehle aayega, kyunki koi hash bana hi nahi. Stopwatch wala chor ise shabdon jitna saaf padh leta hai. Isliye har case me password ko kisi na kisi hash se check karo:

```js
const right = await matches(password, member?.hash ?? standIn);
```

`standIn` aisa hash hai jo kisi ka nahi hai. Use server start hote waqt `makeHash` se banao, taaki uski cost aaj wali ho. Code me copy kiya hua hash purani cost par reh jaata hai jab `COST` badhta hai, aur fark wapas aa jaata hai.

**3. Faisla kaam ke baad.** `member`, `right` aur `closed` ko ab dekho. `!member` us `if` me rehna hi chahiye: jo stand-in ka password guess kar le, wo bhi andar nahi aana chahiye.

**4. Chup log.** Log galti se apna password email wale box me likh dete hain. Isliye log ye kehta hai ki login fail hua, ye nahi ki kya likha gaya tha.

## Aam galtiyan

- "Closed" sirf unhe batana jinke paas sahi password hai. Purane passwords bhi leak hote hain, aur chor jaan jaata hai ki ye wala sahi tha aur shayad us insaan ke doosre accounts bhi khol de.
- Har request ke andar naya stand-in banana aur phir use check karna: ajnabi ke liye do hash, member ke liye ek.
- Yahi leak doosri jagahon par. Sign-up par "ye email pehle se juda hai" aur password bhoolne par "aisa koi email nahi" bhi wahi baat bata dete hain. Asli sites dono me kehti hain "humne aapko mail bhej diya hai".

Asli server baar-baar try karne wale ko dheema bhi karta hai, aur members ko dikhata hai ki unka pichhla login kab hua. Waqt kabhi bilkul barabar nahi ho sakta, par ek poora dheema hash gaayab hona wo fark hai jo network ke paar bhi pakda jaata hai.

## Poora solution

[[code-tabs]]
