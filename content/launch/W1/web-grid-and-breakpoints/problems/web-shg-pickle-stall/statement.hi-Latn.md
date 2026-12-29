**`style.css` me dono lists `.jars` ka layout likho, bina `@media` ke.** HTML pakka hai: `#new` me do `.jar` cards, `#all` me saat.

- Ek row me jitne aayen utne, har ek kam se kam `200px`, beech me `16px`, side aur neeche.
- Bhari row ke cards list ko kinare se kinare bharen, barabar chaude.
- `#all` ki aakhri row adhoori ho to uske cards baaki jitne chaude.
- List ke saare cards ek row me aayen to poori row baant len. To `#new` me right me kabhi khaali jagah nahi.
- List khud `200px` se patli ho to card list jitna. 240 px se upar sideways scroll nahi.

List screen se 48 px patli, zyada se zyada `1080px`. Ye diya hai.

**Example**

| List ki width | Ek row me, `#all` | Ek row me, `#new` |
|---|---|---|
| 415 px | 1 | 1 |
| 416 px | 2 | 2 |
| 632 px | 3 | 2 |
| 1080 px | 5 | 2 |

632 px par 200 px ke teen cards aur 16 px ke do gaps theek aate hain.
