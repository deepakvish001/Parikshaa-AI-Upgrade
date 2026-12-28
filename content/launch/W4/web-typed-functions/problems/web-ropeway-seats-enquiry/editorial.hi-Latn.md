## Idea

`seatsLeft` number de hi nahi sakta, kyunki number abhi aaya nahi. Wo ek promise deta hai, aur type batata hai ki promise ke andar kya hai: `Promise<number | null>`. Angle brackets ke beech wo likha hota hai jo intezaar ke **baad** milega.

```ts
const asked = seatsLeft("sat-1");       // Promise<number | null>
const left = await seatsLeft("sat-1");  // number | null
```

`enquiry.ts` ka ek error keh raha tha ki promise aur `1` kabhi barabar nahi ho sakte. Ye types ka nakhra nahi tha: yahi bug board par `[object Promise]` likh raha tha.

## Kadam dar kadam

**1. Intezaar karo, aur type me bhi likho.** `await` `async` function ke andar chalta hai, aur aisa function hamesha promise deta hai. Isliye `string` ban jaata hai `Promise<string>`, jabki code me ab bhi `return "Full"` hi likha hai.

**2. Pehle `null` ko alag karo.**

```ts
if (left === null) return "Not running";
if (left === 0) return "Full";
```

Pehli line ke baad `left` seedha `number` hai. Zero ek jawab hai: station ne dekha, aur trip bhari hui hai. `null` alag baat hai: aaj wo trip hai hi nahi.

**3. Saare sawaal bhejo, phir ek baar intezaar karo.**

```ts
const answers = await Promise.all(tripIds.map((id) => seatsLeft(id)));
```

`map` saare sawaal shuru kar deta hai aur promises ki list deta hai. `Promise.all` use ek promise bana deta hai jiske andar list hai, `(number | null)[]`, usi order me. Khaali list turant taiyaar hoti hai.

**4. Jodo.** `left ?? 0` us trip ko 0 ginta hai jo nahi chal rahi. Jod 0 se shuru hota hai, isliye khaali list bhi chal jaati hai.

## Aam galtiyan

- **`if (!left)`.** `0` aur `null` dono falsy hain, isliye bhari hui trip par `Not running` likha aata hai. Ye galti types ko nahi dikhti.
- **`null` ki jaanch nahi.** Backticks wala text kuch bhi le leta hai, isliye board par `null seats left` aata hai aur koi type error nahi.
- **Loop ke andar `await`.** Jod sahi hai, par doosra sawaal pehle jawab ke baad hi nikalta hai. Paanch trips, paanch intezaar.
- **`Promise<any>`.** Laal lines chali jaati hain, aur unke saath jo bahar aata hai uski har jaanch bhi.

## Poora solution

[[code-tabs]]
