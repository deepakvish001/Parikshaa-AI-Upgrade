## Idea

Starter ka `Status` haath se copy hua tha, aur server aage badh gaya: ab platform `null` bhi ho sakta hai, par copy ko kisi ne nahi bataya. Jo type function se hi nikaali jaaye wo peeche nahi reh sakti.

```ts
export type Question = Parameters<typeof runningStatus>;
export type Status = Awaited<ReturnType<typeof runningStatus>>;
```

Doosri line ko andar se padho. `typeof runningStatus` function ki type hai, `ReturnType` wo promise hai jo function deta hai, aur `Awaited` wo cheez hai jo `await` us promise me se nikaalta hai. `Parameters` arguments ko tay lambai ki list banakar deta hai: pehle ek text, phir ek din.

## Kadam dar kadam

**1. Types ko aar-paar jaane do.** `remember` ko pata nahi hona chahiye ki kya poochha ja raha hai. Jo function use mila, usi se wo do types leta hai:

```ts
export function remember<A extends readonly unknown[], R>(ask: (...args: A) => Promise<R>): (...args: A) => Promise<R>
```

`seatsLeft` ke liye `A` ek text aur ek number hai, aur `R` hai `number`. Notice ke liye `A` khaali list hai.

**2. Har sawaal ki ek key banao.** `JSON.stringify(args)` quotes aur commas rakhta hai, isliye train `421` coach 12 aur train `4211` coach 2 alag rehte hain.

**3. Promise rakho, jawab nahi.** Asli baat yahi hai:

```ts
const answer = ask(...args);
answers.set(key, answer);
```

Promise turant mil jaata hai, jawab se bahut pehle. Doosra board poochhta hai to use wahi promise milta hai aur wo usi ka intezaar karta hai. Promise kabhi falsy bhi nahi hota, isliye jawab `0` ke liye alag se kuch nahi karna.

**4. Failure ko bhool jao.** `answer.catch(() => answers.delete(key))` use hata deta hai. Bulane wale ko fail hua promise phir bhi milta hai, aur wo bata sakta hai.

## Aam galtiyan

- **Pehle intezaar, baad me rakhna.** Dono boards pehla jawab aane se pehle dekh lete hain, isliye server se do baar poochha jaata hai.
- **Fail hua promise rakh lena.** Phir notice hamesha fail hota hai, jabki line khaali ho chuki hai.
- **`args.join("")`.** `421` aur 12 ka text wahi banta hai jo `4211` aur 2 ka. Ek coach ko doosre ki seats mil jaati hain.
- **`any`.** Sab chalta hai, par `askSeats("421", "12")` ab roka nahi jaata.

## Poora solution

[[code-tabs]]
