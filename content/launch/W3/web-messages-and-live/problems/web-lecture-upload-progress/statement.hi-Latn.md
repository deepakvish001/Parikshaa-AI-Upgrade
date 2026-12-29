**`script.js` likho** taaki lecture upload har step dikhaye par screen reader ko kuch hi bataye. Baaki files pakki; dono live regions HTML me.

`startUpload(name, report)` `upload.js` se. Har part ke baad `report({ percent, state })` bulata hai. `Send next part` ek part bhejta hai. `What is heard` me screen reader ki boli dikhti hai.

**`Upload` click** `#lecture` wali recording shuru karta hai:

- `#bar` `0`, `#percent` `0%`, `#trouble` khaali.
- `#said` `Uploading Physics lecture 4`, chune naam ke saath.

**Har report** `#bar` `value` aur `#percent` text set kare, jaise `40%`.

| `state` | Kya bole |
|---|---|
| `"sending"` | `#said` me `25% sent`, `50% sent`, `75% sent` jab wo mark aaye ya paar ho; warna kuch nahi |
| `"done"` | `#said` `Physics lecture 4 is uploaded` |
| `"failed"` | `#said` khaali, `#trouble` `Maths lecture 9 stopped at 55%` |

- Do marks paar ho to sirf bada.
- Khoya part dobara jaata hai, `percent` neeche ja sakta hai. Ek upload me koi mark do baar nahi, bade ke baad chhota nahi.
- Har naya upload naye marks.

**Example.** Chemistry `15`, `60`, `90`, `100`. `Uploading Chemistry lecture 2` ke baad `50% sent`, `75% sent`, `Chemistry lecture 2 is uploaded`.
