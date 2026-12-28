## Idea

Lambe kaam ko do jawab chahiye. Pehla turant milta hai: `202`, yaani "le liya, abhi hua nahi", aur ek address jahan poochha ja sake. Doosra hai khabar. Page har kuch second me us address se poochh sakta hai, par sasta ye hai ki **ek jawab khula** rakho aur jab bhi kuch ho, usme ek line likh do. Server-sent events bas itne hi hain: ek aam HTTP jawab jo der se khatam hota hai.

## Ek-ek kadam

**1. Kaam lena.** `startPrint` turant laut aata hai. Printer ka intezaar mat karo; `202` aur `Location` bhejo.

**2. Stream kholna.** Headers, phir pehla event. Jo page beech me khulta hai wo printer ke hilne tak khaali na dikhe:

```js
res.set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
const send = (print) => res.write(`data: ${JSON.stringify(print)}\n\n`);
```

Khaali line, yaani doosra `\n`, browser ko batati hai ki event poora hua. `res.json` aur `res.send` jawab khatam kar dete, isliye yahan `res.write` hai.

**3. Suno, par sirf is print ko.** Printer ke paas saare prints ke liye ek hi event hai. `id` milaao.

**4. Khatam hone ke do raaste.** Print poora hua: hum `res.end()` call karte hain. Ya page band ho gaya: hamare code ko koi batata nahi, par response `close` emit karta hai. Dono cases me karta hai, isliye safaai ke liye ek line kaafi hai:

```js
res.on("close", () => printer.off("progress", onProgress));
```

**5. Pehle se poora.** Tab koi progress kabhi nahi aayegi. Pehle event ke baad bhi `done` dekho, aur khatam karo.

## Aam galtiyan

- **`close` hi nahi.** Saare test green hain. Par jo bhi page kabhi khula, ek function peeche chhod gaya, aur printer un sabko hamesha call karta hai. Ek hafte baad server slow hai aur memory bhari hui.
- **`close` par `removeAllListeners`.** Ek page jaata hai, aur baaki sab chup ho jaate hain.
- **Poore ho chuke print par kuch nahi.** Page ghoomta rehta hai, jabki saare 500 pass table par pade hain.
- **`id` nahi dekha.** Ek school ho to sab theek. Do hon to har ek ko doosre ke number dikhte hain.

Browser me ye `new EventSource("/prints/1/events")` hai. Jawab khatam hone par wo khud dobara connect karta hai, isliye page `done` padhte hi `close()` call karta hai. Lambi aur shaant stream par log har aadhe minute me ek comment line, `: still here`, bhi bhejte hain, taaki beech ka koi proxy line ko mara hua na samjhe.

## Poora solution

[[code-tabs]]
