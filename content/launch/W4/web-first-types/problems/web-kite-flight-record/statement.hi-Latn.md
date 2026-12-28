Sardar Colony ki chhaton par har din ki sabse lambi patang udaan board par likhi jaati hai. Board udaane wale ka naam aur minutes ulajha deta hai. **`longest` aur `split` ko `record.ts` me theek karo**; baaki files fixed hain.

Ek type ye bhi bata sakta hai ki chhoti si list ki har jagah par kya hai, aur kitni jagah hain:

```ts
const seat: [string, number] = ["Coach S4", 32];
```

Pehle text, phir number, aur uske aage kuch nahi. Aise type ke bina TypeScript ko bas ek list dikhti hai jiska koi bhi item `string | number` hai: text **ya** number.

Har function jo deta hai, uska type likho. Phir errors ke peeche chalo.

| Function | Kya deta hai |
|---|---|
| `longest` | udaane wala, phir minutes |
| `split` | poore ghante, phir bache hue minutes |

- Do udaan barabar lambi hon to list me pehle wali ka record rehta hai.
- Jis din koi udaan nahi, us din `longest` `Nobody` aur `0` deta hai.

`promise.ts` sirf compiler se poochhta hai ki tumhare types sahi hain ya nahi; uska kuch bhi page par nahi chalta. `any`, `as` ya `@ts-` comment `record.ts` me mat lagao.

**Example.** **14 January** ko record `Meera Solanki` ka hai, `1 h 15 min`, aur Yusuf ki row `0 h 25 min` kehti hai.
