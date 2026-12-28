## Idea

Body bytes ban kar aati hai. Aap kaun sa reader chunte ho, usi se tay hota hai ki aapke route ko kya milega:

| Reader | `req.body` |
|---|---|
| `express.json()` | wo value jo JSON me likhi hai |
| `express.text()` | ek text |
| `express.raw()` | ek `Buffer`: bytes, bina badle |

Har reader `Content-Type` dekhta hai aur sirf apni tarah ki body leta hai. Isliye kai readers ek ke baad ek lag sakte hain, aur body uske paas jaati hai jo uske liye sahi hai.

## Ek-ek kadam

**1. Slips.** `express.text()` `text/plain` ko khud hi le leta hai.

**2. Lines ko jodo.** `\n` par todo, `trim` ke baad jo khaali ho use chhodo, aur baaki ko colon par kaato. `trim` `\r` ko bhi hata deta hai. `totals[area] ?? 0` naye area ko 0 se shuru karta hai.

**3. Photos.** `express.raw` ko type batana padta hai, warna wo `application/octet-stream` ka intezaar karta hai. Use `limit` bhi chahiye: aap zyada na bolo to har reader 100 kB par ruk jaata hai aur `413` deta hai. Phone ki photos isse badi hoti hain.

**4. Photo waapas bhejo.** `Buffer` ka `length` bytes ginta hai. `res.type("image/png")` browser ko batata hai ki ye picture hai. Iske bina Express sirf itna bolta hai: "kuch bytes".

## Aam galtiyan

- **Photo ko text ki tarah padhna.** Text har byte ko nahi rakh sakta. Jo letter nahi hai wo badal jaata hai ya kho jaata hai, aur picture kharab ho jaati hai.
- **Text ke letters ginna.** `₹` ek letter hai aur 3 bytes.
- **`line === ""` se poochhna.** `\r\n` ho to khaali line me bhi `\r` hota hai, aur wo bina naam ka area ban jaati hai.

## Poora solution

[[code-tabs]]

Web page aksar photo ko doosri fields ke saath bhejta hai, `multipart/form-data` ban kar. Uske liye kaam par log `multer` jaisa package use karte hain.
