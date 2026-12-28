## Idea

Tumhara JavaScript **ek hi thread** par chalta hai. Jab tak lamba loop chalta hai, na koi timer chalta hai, na kisi file ka callback. Server me har visitor ruk jaata hai. To lamba kaam do tarah ka hota hai:

- **Tumhara apna loop.** Use tukdon me kaato, aur beech me event loop ko ghoomne do.
- **Jo kaam Node aage de deta hai.** Files ka kaam aur `scrypt` 4 threads ke **thread pool** me chalte hain. Wo tumhare code ko nahi rokte, par paanchwa kaam queue me rukta hai, chahe use ek chhoti si file hi padhni ho.

## Ek-ek kadam

**1. Asli turn do.** `setImmediate` tabhi wapas aata hai jab loop ghoom chuka ho. `node:timers/promises` wale ko await kar sakte ho:

```js
if (readings + 2 > READINGS_A_TURN) {
  await nextTurn();
  signal?.throwIfAborted();
  readings = 0;
}
```

**2. Jo mehnga hai use gino.** Search ka ek step andar aane wala din bhi padhta hai aur bahar jaane wala bhi: do readings.

**3. Signal dekho**, shuru me aur har turn ke baad. Koi aur use turn ke dauraan hi abort kar sakta hai.

**4. Teen haath, ek queue.** Ek hi async function ko teen baar shuru karo. Har ek agli jagah leta hai, apne seal ka intezaar karta hai, phir ek aur leta hai. `next` padhne aur badhane ke beech koi `await` nahi, isliye koi page do baar nahi liya jaata. Jawab apne page ki jagah par jaata hai, isliye farak nahi padta ki pehle kaun khatam hua.

## Aam galtiyan

- **Tukdon ke beech `await null` ya `process.nextTick`.** Loop ke aage badhne se pehle promises aur ticks khatam kiye jaate hain. Kaam kat to gaya, par turn kisi aur ko nahi mila.
- **`Promise.all` se teen-teen ke batches.** Ek lamba page, aur uske khatam hone tak do haath khaali khade rehte hain.
- **Saare pages par ek `Promise.all`.** Pool bhar jaata hai, aur har file ka padhna seals ke peeche rukta hai.

Bahut bhaari ginti jo kai seconds chale, uske liye log `worker_threads` use karte hain.

## Poora solution

[[code-tabs]]
