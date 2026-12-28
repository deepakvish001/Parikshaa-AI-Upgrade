## Idea

JavaScript ek waqt me code ka ek hi tukda chalata hai, phir bhi do orders ek doosre ke raaste me aa sakte hain. Ye jahan hota hai wo jagah `await` hai.

Async function ko call karo to **pehle `await` tak** sab kuch turant aur bina ruke chalta hai, saade code ki tarah. `await` par function side ho jaata hai aur doosra code chalta hai. Jab wo wapas aata hai, duniya badal chuki ho sakti hai: jo tumne pehle dekha tha wo purani khabar hai.

Starter gate ko dekhta hai, phir logbook ke liye 20 ms rukta hai, phir gate leta hai. Un 20 ms me Bhim bhi dekh leta hai, aur gate ab bhi khaali lagta hai.

## Ek-ek kadam

**1. Dekhna aur lena saath-saath.** Beech me `await` na ho to koi ghus nahi sakta:

```js
if (holders.has(gate)) throw new Error(`${gate} is with ${holders.get(gate)}`);
holders.set(gate, keeper);
```

**2. Phir jitna rukna hai ruko.** Logbook aur kaam baad me aate hain, jab gate par nishaan lag chuka hai.

**3. Hamesha wapas do.** Gate lene ke baad ka sab kuch `try` me rakho, aur gate ko `finally` me khaali karo. Wo jawab ke baad bhi chalta hai aur error ke baad bhi, aur error phir bhi caller tak pahunchta hai.

**4. `return await` likho.** Sirf `return work()` ho to `finally` tabhi chal jaayega jab kaam abhi chal raha hai, aur gate bahut jaldi khaali ho jaayega.

## Aam galtiyan

- **Mana karna `try` ke andar.** Tab `finally` us keeper ke liye bhi chalta hai jise mana kiya gaya, aur kisi aur ka gate khaali kar deta hai. Teesra keeper andar aa jaata hai.
- **Logbook `try` se pehle.** Likhna fail ho to gate hamesha ke liye band reh jaata hai.
- **`finally` hi nahi.** Ek pahiya atka, aur us gate ko phir koi use nahi kar sakta.

Ye baat ek Node process ke andar sach hai. Kai processes wahi gates share karein, to lena database me ek hi step me hona chahiye.

## Poora solution

[[code-tabs]]
