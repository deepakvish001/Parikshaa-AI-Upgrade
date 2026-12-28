## Idea

Cookie ek chhoti si parchi hai. Server use ek baar likhta hai, header `Set-Cookie` me. **Browser** use rakhta hai aur sahi address ki har request ke saath khud wapas bhejta hai, header `Cookie` me. Yaani hamara server kisi ko yaad nahi rakhta: har request apna stop saath laati hai. Isi liye restart ke baad bhi sab chalta hai, aur do logon ko kabhi ek doosre ka stop nahi dikhta.

## Ek-ek kadam

**1. Parchi likho.**

```js
res.cookie("myStop", board.stop, { ...PLACE, maxAge: HALF_A_YEAR });
```

`path: "/board"` batata hai ki cookie kahan bheji jaaye. Express me `maxAge` **milliseconds** me hota hai; header use seconds me likhta hai. `maxAge` na ho to cookie sirf browser band hone tak rehti hai.

**2. Use padho.** `cookie-parser` header ko `req.cookies` bana deta hai. Cookie na ho to `req.cookies.myStop` `undefined` hota hai.

**3. Us par bharosa mat karo.** Cookie us insaan ke computer par thi, aur wahan use koi bhi badal sakta hai. Wo bhi input hai, body ki tarah. Isliye ek hi function dono ko parakhta hai:

```js
if (typeof code !== "string" || !Object.hasOwn(stops, code)) return null;
```

`Object.hasOwn` sirf wahi dekhta hai jo humne list me likha. `stops[code]` wo bhi dhoondh leta hai jo har object ke paas janm se hota hai, jaise `constructor`.

**4. Wapas lo.** Server browser ke andar haath nahi daal sakta. Wo wahi cookie dobara bhejta hai, beete hue waqt ki date ke saath, aur browser use phenk deta hai. Browser cookies ko naam **aur path** se pehchaanta hai, isliye path wahi hona chahiye jo pehle tha. Ek hi constant, `PLACE`, ho to dono alag ho hi nahi sakte.

## Aam galtiyan

- **Path ke bina `clearCookie("myStop")`.** Ye `/` wali cookie hatata hai, jo kisi ke paas hai hi nahi. Jawab `204` aata hai, aur purana stop wahin rehta hai.
- **`maxAge` me seconds.** Header me `Max-Age=15552` aata hai, aur stop kareeb chaar ghante me bhool jaata hai.
- **Sirf `PUT` me check karna.** Kisi band ho chuke stop ki ek purani cookie, aur `GET /board` har subah `500` deta hai.
- **`stops[code]` se hi parakhna.** `constructor` bhi stop maan liya jaata hai, bina naam aur bina buses ke.

## Poora solution

[[code-tabs]]
