Jagruti self-help group apne achaar ek page se bechta hai. Log use har tarah ki screen par kholte hain. **`style.css` me dono lists `.jars` ka layout likho, bina kisi `@media` ke.** HTML pakka hai: `#new` me do `.jar` cards hain, `#all` me saat.

- Ek row me utne cards hain jitne aa jaayein, har ek kam se kam `200px` chauda. Cards ke beech `16px` jagah hai, side me bhi aur neeche bhi.
- Bhari hui row ke cards list ko ek kinare se doosre tak bharte hain aur barabar chaude hain.
- Agar `#all` ki aakhri row poori nahi bhari, to uske cards baaki cards jitne hi chaude rehte hain.
- Agar kisi list ke saare cards ek row me aa jaayein, to wo poori row baant lete hain. Isliye `#new` me right me kabhi khaali jagah nahi rehti.
- Agar list khud `200px` se patli ho, to card list jitna patla hai. Page 240 px aur usse badi width par kabhi sideways scroll nahi karta.

List screen se 48 px patli hai, aur zyada se zyada `1080px` chaudi. Ye diya hua hai.

**Example**

| List ki width | Ek row me, `#all` | Ek row me, `#new` |
|---|---|---|
| 415 px | 1 | 1 |
| 416 px | 2 | 2 |
| 632 px | 3 | 2 |
| 1080 px | 5 | 2 |

632 px par 200 px ke teen cards aur 16 px ki do jagah theek-theek aa jaati hain.
