Meera aur Joseph ki shaadi me dono taraf ne apna-apna register rakha. Meera ki taraf har guest ki ek line hai, Joseph ki taraf har family ki ek line. Gate ko ek hi list chahiye. **`gate.ts` ke teeno functions likho.** Baaki files fixed hain.

Pehle `registers.ts` kholo. `Entry` ya to `Guest` hai ya `Family`, aur koi field nahi batata ki kaunsa. Guest entry me key `phone` hamesha hoti hai, chahe wahan kuch likha na ho.

**`line(entry)`** text deta hai:

| Entry | Text |
|---|---|
| guest | `Asha Menon, phone 55510 34500` |
| guest, phone `undefined` ya `""` | `Ravi Nair, no phone` |
| family | `Pillai family from Karur, count 5` |
| family, village `""` | `Iyer family from somewhere, count 4` |

**`heads(entry)`** batata hai kitne log aayenge: guest ke liye `1`, family ke liye `count`. Count `0` ho to `0` hi rahta hai: abhi kisi ne haan nahi kaha.

**`gateList(guests, families)`** dono ki ek list deta hai, naam se A se Z tak.

**Types sahi baithne chahiye.** Jo file milti hai wo har entry se phone maangti hai, aur ye type error hai. Jab tak error hai, Submit pass nahi hota. `any`, `as` ya `@ts-` comment mat likho.

**Example.** **Haldi** ke liye page kehta hai `People to expect: 10`, aur list `Asha Menon, phone 55510 34500` se `Zoya Khan, phone 55510 20011` tak jaati hai, dono families beech me.
