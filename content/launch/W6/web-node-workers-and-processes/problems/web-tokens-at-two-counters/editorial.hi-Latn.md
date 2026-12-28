## Idea

Ek Node process apni JavaScript ek hi processor par chalata hai. `node:cluster` se wahi program kai baar chalta hai, aur pehla process har naya connection baari-baari se agle ko deta hai. Har process ki **apni memory** hoti hai: `counter.js` me `last` naam ka variable do baar hota, aur dono counters token 1 dete. Isliye jo cheez ek hi honi chahiye wo ek hi jagah rehti hai, yahan office me, aur baaki use messages se maangte hain.

## Ek-ek kadam

**1. Pehle number, phir intezaar.** Ek hi waqt me kai sawaal khule hote hain, aur har `await` par koi doosra chal sakta hai. Isliye number pehle `await` se pehle lo:

```js
last += 1;
const line = { token: last, name: question.name, counter };
await writeDown(line);
```

Book ki lines ginna jaldi hoga: jo line abhi likhi ja rahi hai wo usme hai hi nahi.

**2. Id wala sawaal.** Messages chitthi jaise hain: jawab ko uske sawaal se kuch nahi jodta. Chhota naam jaldi likha jaata hai, isliye jawab ek doosre se aage bhi nikal jaate hain. Counter har sawaal ko ek id deta hai, us id par `resolve` ko `Map` me rakhta hai, aur office id wapas bhejta hai:

```js
waiting.get(id)?.(value);
```

**3. Ek listener.** `process.on("message")` ek hi baar hai, function ke bahar. Har call me lagao to wo kabhi hatega nahi.

**4. Jab counter girta hai.** `cluster` event `"exit"` deta hai, aur `cluster.fork()` naya counter kholta hai. Uski memory khaali hoti hai, aur isse fark nahi padta, kyunki ginti wahan thi hi nahi.

## Aam galtiyan

- **Har call me `process.once("message", resolve)`.** Intezaar karne wale sab pehla jawab le lete hain, aur do logon ke paas ek hi token hota hai.
- **Pehle sawaal ko pehla jawab.** Ye tab tak chalta hai jab tak lamba naam chhote se pehle na aaye.
- **Ginti counter me rakhna.** Ek process ke saath aazmao to sab sahi lagta hai.

`child_process.fork` kisi bhi doosri file ke liye yahi `send` aur `"message"` deta hai. Office khud khatam ho jaaye to uski ginti gayi, aur kai machines ho to wo madad kar hi nahi sakta. Kaam par aisa number database se aata hai.

## Poora solution

[[code-tabs]]
