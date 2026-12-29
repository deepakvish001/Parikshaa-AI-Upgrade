**`record.ts` me `longest` aur `split` theek karo.** Ye din ki sabse lambi patang udaan board par likhte hain, par board udaane wale ka naam aur minutes ulajha deta hai. Baaki files fixed hain.

Ek type ye bhi bata sakta hai ki chhoti list ki har jagah par kya hai, aur kitni jagah hain:

```ts
const seat: [string, number] = ["Coach S4", 32];
```

Pehle text, phir number, aur uske aage kuch nahi. Ise tuple type kehte hain. Iske bina TypeScript ko bas ek list dikhti hai jiska koi bhi item `string | number` hai: text **ya** number.

Har function ka return type likho. Phir errors ke peeche chalo.

| Function | Kya deta hai |
|---|---|
| `longest` | udaane wala, phir minutes |
| `split` | poore ghante, phir bache hue minutes |

- Do udaan barabar lambi hon to list me pehle wali ka record rehta hai.
- Jis din koi udaan nahi, us din `longest` `Nobody` aur `0` deta hai.

`promise.ts` sirf compiler se poochhta hai ki tumhare types sahi hain ya nahi; uska kuch bhi run nahi hota. `record.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** **14 January** ko record `Meera Solanki` ka hai, `1 h 15 min`, aur Yusuf ki row `0 h 25 min` kehti hai.
