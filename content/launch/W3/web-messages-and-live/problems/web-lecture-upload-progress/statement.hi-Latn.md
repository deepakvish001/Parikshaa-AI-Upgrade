Farhan sir apne lectures slow line par upload karte hain. Bar har step dikhata hai. Sunne wala bhi jaanna chahta hai, par aath baar nahi. **`script.js` likho.** Baaki files pakki hain, aur dono live regions HTML me hain.

**Upload.** `startUpload(name, report)` `upload.js` se aata hai. Har part ke baad wo `report({ percent, state })` bulata hai. Yahan `Send next part` par ek click ek part bhejta hai. `What is heard` me wo list hai jo screen reader bolega.

**`Upload` par click** `#lecture` me chuni hui recording shuru karta hai:

- `#bar` `0` par jaata hai, `#percent` `0%` par, aur `#trouble` khaali hota hai.
- `#said` kehta hai `Uploading Physics lecture 4`, chune hue naam ke saath.

**Har report** `#bar` ki `value` aur `#percent` ka text badalti hai, jaise `40%`. Kya bola jaata hai:

| `state` | Kya bola jaata hai |
|---|---|
| `"sending"` | `#said` kehta hai `25% sent`, `50% sent` ya `75% sent`, jab wo mark aa jaaye ya paar ho; warna kuch nahi badalta |
| `"done"` | `#said` kehta hai `Physics lecture 4 is uploaded` |
| `"failed"` | `#said` khaali hota hai aur `#trouble` kehta hai `Maths lecture 9 stopped at 55%` |

- Jo step do marks paar kare wo sirf bada wala bolta hai.
- Khoya hua part dobara jaata hai, isliye `percent` neeche bhi ja sakta hai. Ek upload me koi mark do baar nahi bola jaata, aur bade mark ke baad chhota mark bhi nahi.
- Har naya upload naye marks se shuru hota hai.

**Example.** Chemistry `15`, `60`, `90`, `100` jaata hai. `Uploading Chemistry lecture 2` ke baad sunaai deta hai `50% sent`, `75% sent`, `Chemistry lecture 2 is uploaded`.
