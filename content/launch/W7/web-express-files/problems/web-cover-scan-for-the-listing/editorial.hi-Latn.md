## Idea

Phone file ke **baare me** jo bhi kehta hai, galat ya banaya hua ho sakta hai: naam, type, length. Sach sirf bytes hain. Isliye bytes khud gino, pehle wale khud dekho, naam khud banao, aur disk par **sabse aakhir me** likho, jab mana karne ko kuch na bacha ho.

## Ek-ek kadam

**1. Padho, par ek had tak.** `express.raw` body ko ek `Buffer` me jama karta hai, par default me tabhi jab header `application/octet-stream` kahe. Hume har body chahiye, aur limit se zyada kabhi nahi:

```js
express.raw({ type: () => true, limit: LIMIT })
```

Ye pehle batayi hui length dekhta hai, aur bytes aate waqt bhi ginta rehta hai. Chunked request length nahi batati, isliye wahan ginna hi bachata hai. Limit ke paar ye `entity.too.large` type ke error ke saath ruk jaata hai; char parameters wala function use 413 bana deta hai.

**2. Type.** Zyadatar file formats ek tay nishaan se shuru hote hain. `latin1` har byte ka ek letter banata hai, isliye pehle barah bytes text ki tarah compare ho sakte hain. WebP me dono hisse zaroori hain: sirf `RIFF` se to `.wav` sound bhi shuru hota hai.

Khaali request me `req.body` `undefined` ho sakta hai, isliye `?? Buffer.alloc(0)` use bhi baaki sab ki tarah 415 me le jaata hai.

**3. Naam.** `randomUUID()` ko na yaad rakhna padta hai, na folder dekhna. Variable wala counter restart ke baad phir 1 se shuru hota hai aur purane cover ke upar likh deta hai. Ending us type se aati hai jo humne dekha, isliye kal bhi type pata rehta hai.

**4. Wapas dena.** `root` ke saath `sendFile` folder se bahar jaane se mana karta hai aur ending se type lagata hai. `nosniff` browser se kehta hai ki isi type ko maano, andaaza mat lagao: "GIF" ke andar aage HTML bhi ho sakta hai.

## Aam galtiyan

- **Sirf `Content-Length` dekhna.** Seedhe phone rukte hain, baaki nahi.
- **Pehle likhna, baad me test karna.** Har mana ki hui file disk par reh jaati hai, jab tak disk bhar na jaaye.
- **`limit: "1kb"`** jab niyam 1000 bytes ka hai: wo 1024 hota hai.

Kaam par covers aksar signed address se seedhe S3 jaisi storage me jaate hain, aur ek library saikdon tarah ke pehle bytes pehchaanti hai. Server aksar photo ko naye sire se bhi banata hai, jisse usme chhupi har cheez hat jaati hai.

## Poora solution

[[code-tabs]]
