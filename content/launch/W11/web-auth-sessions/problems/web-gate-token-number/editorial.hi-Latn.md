## Idea

Login ke baad session id password ka kaam karti hai: jo use bhejta hai wahi wo insaan maana jaata hai, aur dobara koi nahi poochta. Par cookie visitor ke apne browser me rehti hai, aur wo usme jo chahe likh sakta hai. Isliye id aisi honi chahiye jo guess na ho sake, aur server ko sirf wahi ids maan-ni chahiye jo usne khud di hain.

## Ek-ek kadam

**1. Lambi random id.** Computer ke secure random source se maango:

```js
const id = randomBytes(32).toString("base64url");
```

Ye 32 bytes hain, jo 43 aise characters me likhe jaate hain jo cookie me safe hain. Aisi ids itni saari hain ki har second das lakh try karne wala chor bhi poori zindagi me ek nahi pakad paayega. 16 bytes bhi kaafi hote.

**2. Server yaad rakhta hai.** `Map` id se flat tak le jaata hai. Cookie us token jaisi hai jo coat jama karne par milta hai: wo hook ka number batati hai, coat ke baare me kuch nahi. Jo id `Map` me nahi hai uske liye `undefined` milta hai, aur `server.js` `401` deta hai.

**3. Har login par nayi id.** Phone aur laptop dono ko apni-apni id milti hai. Baad me ek ko band kar sakte ho, doosre ko chhede bina.

## Chor kya try karta hai

- **Agla number.** Aage zeros lagane se `2` lamba hota hai, guess karna mushkil nahi hota.
- **Agle number ka hash.** `sha256("2")` random dikhta hai, par use koi bhi nikaal sakta hai. Aage ek fixed word jodne se bhi zyada der kaam nahi chalta: jisne code dekha hai wo use jaanta hai, aur restart ke baad ginti phir se shuru hokar wahi ids deti hai. Jo andar jaata hai wahi anjaan hona chahiye.
- **Apna likha text.** Base64 sirf likhne ka doosra tareeka hai. Agar cookie me `{"flat":"A-201"}` base64 me hai, to chor use padhta hai, `A-202` likhta hai aur padosi ban jaata hai.
- **Agla `Math.random`.** Wo secrets ke liye nahi bana hai. Uske kuch numbers se agle numbers nikaale ja sakte hain.

## Kaam par

Log `express-session` jaisa package use karte hain, jo id isi tarah banata hai aur sessions ko database me rakh sakta hai. Hamare sessions memory me hain, isliye restart par sab log out ho jaate hain. Asli server purane sessions khatam bhi karta hai, cookie sirf HTTPS par bhejta hai, aur id kabhi log me print nahi karta.

## Poora solution

[[code-tabs]]
