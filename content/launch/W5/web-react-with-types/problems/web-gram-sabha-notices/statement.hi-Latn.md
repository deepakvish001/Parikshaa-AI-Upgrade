Ek gram panchayat apne notices ek page par lagati hai. Abhi card sirf title dikhata hai. **`notice.tsx` me `Notice` aur uske props ka type likho.** Baaki files fixed hain.

| Prop | Kya hai | Card par |
|---|---|---|
| `title` | text | `h2`, jaise abhi hai |
| `kind` | `"meeting"`, `"camp"` ya `"water"`, aur kuch nahi | `article` par ek aur class: `notice camp` |
| `seats` | number, chhoda ja sakta hai | class `seats` wala `p`: `Seats left: 12` |
| `children` | jo andar likha hai, chhoda ja sakta hai | class `details` wale `div` me |

- `title` aur `kind` hamesha diye jaate hain. Aur koi prop nahi.
- `0` seats bhi seats hain: `Seats left: 0`. `seats` ke bina aisi line nahi hoti.
- Andar wo sab aa sakta hai jo page dikha sakta hai: text, number (`0` bhi), ek element ya kai.

**Types bhi gine jaate hain.** `uses.tsx` me kuch uses hain jo sahi hone chahiye aur kuch jo mana hone chahiye; dono gine jaate hain. Type error ke saath Submit pass nahi hota. Mana hain: `any`, `@ts-ignore`, `as unknown`, `as never`.

**Example.** `<Notice title="Eye camp" kind="camp" seats={12}>At the school, from 9 am.</Notice>` apna title, `Seats left: 12` aur text dikhata hai. `No water on Tuesday` sirf apna title dikhata hai.
