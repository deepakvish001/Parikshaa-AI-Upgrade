## Idea

File asal me bytes hi hai. Base64 aur hex bas **bytes ko text me likhne** ke do tareeke hain: base64 chhota hai aur JSON ke andar aaram se jaata hai, hex har byte ko do chinhon me dikhata hai aur padhne ke liye achha hai. Beech me `Buffer` khada hai: inme se kuch bhi andar jaata hai, kuch bhi bahar aata hai.

```js
Buffer.from(data, "base64").toString("hex")
```

Kai formats tay bytes se shuru hote hain, ek nishaan jo batata hai ki file kya hai. Naam koi bhi badal sakta hai; nishaan us program se aata hai jisne file banayi.

## Ek-ek kadam

**1. Pehle decode karo.** `Buffer.from(photo.data, "base64")` file deta hai. Uski `length` hi size hai. Base64 text lagbhag ek tihai lamba hota hai, kyunki wo teen bytes ko chaar chinhon me likhta hai.

**2. Shuruaat hex me lo.** `bytes.toString("hex", 0, 8)` pehle 8 bytes deta hai, jitna sabse lamba nishaan hai. Chhoti file bas kam deti hai, koi error nahi.

**3. Tulna karo.** Nishaan ek list me hain, aur `startsWith` sahi wala dhoondh leta hai. Chaar bytes ke baad kati PNG poore aath se shuru nahi hoti, isliye wo `unknown` hai, aur khaali file bhi.

**4. Wapsi.** `Buffer.from(text, "utf8").toString("base64")`: letters se bytes, bytes se base64.

## Aam galtiyan

- **Nishaan kahin bhi dhoondhna**, `includes` se. `1f8b` kisi bhi photo ke beech me ho sakta hai.
- **Tulna ke liye utf8 me decode karna.** `ff` aur `89` UTF-8 me koi letter nahi hain; wo `�` ban kar kho jaate hain.
- **Caption ke liye `btoa`.** Wo sirf code 255 tak ke letters jaanta hai aur pehle Hindi letter par throw karta hai.

Sahi nishaan ye saabit nahi karta ki file surakshit ya poori hai. Wo bas batata hai ki use kya maan kar kholna hai.

## Poora solution

[[code-tabs]]
