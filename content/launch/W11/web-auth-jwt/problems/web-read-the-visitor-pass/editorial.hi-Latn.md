## Idea

Aise pass ko **JWT** kehte hain, yaani JSON Web Token. Wo secret writing jaisa dikhta hai, par pehle do parts sirf pack kiye hue hain. Base64url bytes likhne ka ek aur alphabet hai, taaki text header ya address me ja sake. Uski koi key nahi hoti, isliye use koi bhi khol sakta hai. Aapne abhi yahi kiya, bina koi secret jaane.

## Ek-ek kadam

**1. Teen parts.** Dots par todo aur gino. Do ya chaar parts hon to yeh kuch aur hai, aage dekhne ki zaroorat nahi.

**2. Kholo.** Jaise pack hua tha, usi raaste ulta chalo:

```js
JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
```

Pehle bytes, phir text, phir object. Beech ka kadam zaroori hai: Hindi ka ek letter teen bytes leta hai, aur emoji chaar. Jo ek byte ko ek letter maan leta hai use toote hue naam milte hain, aur jab tak test ke naam English letters me hon, use pata bhi nahi chalta.

**3. Kachra bhi aayega.** Yeh text bahar se aata hai. JSON na ho to `JSON.parse` error throw karta hai, isliye wo `try` ke andar hai. Aur `null`, `7` aur `[]` bhi sahi JSON hain: names use karne se pehle dekho ki aapke paas sach me object hai.

**4. Private names dhoondho.** Payload ki keys par chalo aur jo list me hain unhe rakho.

## Iska matlab kya hai

- **Pass me kuch bhi private nahi jaata.** Wo browser me pada rehta hai, har request ke saath jaata hai, aur kisi log me bhi pahunch sakta hai. Jisne ek baar dekha wo usme likha phone number padh sakta hai. Usme id rakho, aur baaki server par dekho.
- **Padhna aur maan lena alag hai.** Galat signature wala pass bhi utni hi aasani se padha gaya. Visitor apna pass khol kar flat badal sakta hai aur phir pack kar sakta hai. Office ne hi likha hai, iska saboot teesra part hai, aur wahi agla problem hai.

## Aam galtiyan

- **Sirf `atob`.** Wo `+` aur `/` jaanta hai, `-` aur `_` nahi, aur wo text nahi, bytes deta hai.
- **`replace("-", "+")`** sirf pehla wala badalta hai. `replaceAll` use karo.
- **Yeh sochna ki pass chhupa hua hai**, kyunki use dekhte hi koi padh nahi paata.

Kaam par iske liye `jsonwebtoken` package me `decode` hai. Wo dekhne ke liye accha hai, jaise bug dhoondhte waqt, par kisi ko andar aane dene ke liye kabhi nahi.

## Poora solution

[[code-tabs]]
