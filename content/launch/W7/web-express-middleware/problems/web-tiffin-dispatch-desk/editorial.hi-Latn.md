## Idea

Body padhna ek kaam hai, jo koi bhi ajnabi aapke server se karwa sakta hai. Isliye use sabke liye upar mat rakho. Use har us route par rakho jise wo chahiye, ye poochhne ke **baad** ki request kiski hai. Route apne functions left se right chalata hai, aur desk ka poora plan isi line me hai:

```js
app.post("/rounds", only("dispatcher"), express.json({ limit: 8192 }), …)
```

## Ek-ek kadam

**1. Jo har request ko chahiye, wo sabse pehle.** Ek function id banata hai, header set karta hai, id ko `res.locals` me rakhta hai, aur `finish` par log ki line likhta hai. Neeche kahin bhi mana ho, ye sab uske paas pehle se hota hai.

**2. Guard banane wala function.** `only("rider", "dispatcher")` server start hote waqt ek baar chalta hai, aur aisa middleware deta hai jise yaad rehta hai ki kaun aa sakta hai. Koi role nahi to `401`: hum aapko jaante nahi. Doosra role ho to `403`: jaante hain, phir bhi nahi.

**3. Har route ka apna reader.** `express.json({ limit: … })` bhi ek middleware banata hai, isliye notes ko chhota milta hai aur rounds ko bada. Jis address ka route nahi, uska reader bhi nahi, aur uski body JSON ki tarah kabhi padhi nahi jaati.

**4. Aakhir me.** Pehle `404` un requests ke liye jo kisi ne nahi li, phir chaar parameters wala function. `err.type` batata hai ki body bahut badi thi ya tooti hui.

## Aam galtiyan

- **Guard se pehle reader.** Tooti body wale ajnabi ko `400` milta hai, aur server uske liye 8192 bytes tak padh chuka hota hai.
- **Upar sabke liye ek hi reader.** Limit badi ho to koi bhi bade notes bhej sakta hai; chhoti ho to koi round andar nahi aata.
- **Koi bhi jaani hui key kaafi hai.** Tab rider bhi rounds bhej sakta hai.
- **Guard jo ek hi role jaanta hai.** Tab dispatcher notes nahi padh sakta.

## Poora solution

[[code-tabs]]
