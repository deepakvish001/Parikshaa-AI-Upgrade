## Idea

Ek document poora badalta hai ya bilkul nahi. Yahan teen documents ek saath ke hain: do accounts aur ek entry. Iske liye MongoDB me **transaction** hai: uske saare writes ek saath gine jaate hain, ya koi bhi nahi.

## Ek-ek kadam

**1. Session kholo aur driver ko chalane do.** `client.withSession` ek session deta hai aur aakhir me use band karta hai. `session.withTransaction(work)` transaction shuru karta hai, aapka function chalata hai aur commit karta hai:

```js
await client.withSession((session) =>
  session.withTransaction(async () => {
    // all reads and writes of the transfer
  }),
);
```

**2. Har call ko `{ session }` do.** Session se hi koi call transaction ka hissa banti hai. Jis call me wo nahi, wo akeli database tak jaati hai: turant gini jaati hai, aur use koi wapas nahi leta.

**3. Dekhna bhi andar hi.** Dono accounts ka padhna transaction ke andar hai, pehle `404`, phir `409`. Sab ek hi tasveer dekhte hain ki database me kya hai.

**4. Mana karna ho to error se.** Aapka function throw kare to `withTransaction` sab kuch wapas leta hai aur error aage bhej deta hai. Isliye `throw new Refused(…)` kaafi hai, wo kahin bhi ho.

## Ek hi pal me do

Do transactions account 14 ko badalna chahte hain. Doosra intezaar nahi karta: MongoDB use *write conflict* ke saath khatam kar deta hai. Driver is tarah ke error ko pehchanta hai aur **aapka function shuru se dobara chalata hai**, ab naye balance ke saath. Isliye jaanch andar honi chahiye: doosri baar chalne par use phir se dekhna hai.

Aapki apni machine par transactions ke liye replica set chahiye; akela saada `mongod` unhe mana kar deta hai.

## Aam galtiyan

- **Transaction nahi, pehle paisa nikaala.** Doosra account hai hi nahi to credit gaya. Haath se wapas daalna tabhi tak kaam aata hai jab tak program beech me ruke nahi.
- **Ek call bina session ke.** Shaant test me entry hamesha sahi dikhti hai. Function doosri baar chale to do entries ho jaati hain.
- **Balance transaction se pehle padha.** Paanch transfers, sabko kaafi dikhta hai, aur account 0 se neeche chala jaata hai.
- **`throw` ki jagah `return`.** Jo function chupchaap khatam ho, wo poora hua maana jaata hai, aur uske writes commit ho jaate hain.

## Poora solution

[[code-tabs]]
