## Idea

Flex item ko apni width do kadam me milti hai. Pehle wo apna **basis** leta hai. Phir row dekhti hai kitni jagah bachi, aur use **grow** ke hisaab se baant deti hai. Tumhare numbers sirf doosre kadam me chalte hain. Isliye width ko theek ghanton ke hisaab se chalna hai to pehle kadam me kuch nahi milna chahiye: basis `0`.

## Kadam-kadam

**1. Row aur pakka label.**

```css
.day { display: flex; gap: 8px; }
.day-name { flex: 0 0 88px; }
```

Teen values ko grow, shrink, basis padho: na kabhi bada, na kabhi chhota, 88 px.

**2. Baaki jagah blocks baant lete hain.**

```css
.block { flex: var(--hours) 1 0; }
```

Har block 0 se shuru karta hai. Tab khaali jagah label aur gaps ko chhod kar saari width hai, aur har block uske `--hours` hisse leta hai. 320 px ke phone par Monday ke paas 6 ghanton ke liye 176 px hain, yaani lagbhag 29, 59 aur 88 px.

Ek hi rule har din ke kaam aata hai. Row ke ghante browser khud jodta hai, isliye 6 ya 5 kahin likhna nahi padta.

## Aam galtiyan

- **Sirf `flex-grow: var(--hours)`.** Basis `auto` hi rehta hai, yaani text ki width. Lamba revision text pehle apni jagah le leta hai, aur sirf bachi hui jagah baanti jaati hai. Phir 2 ghante ke do blocks barabar nahi rehte.
- **Percent me width.** `calc(var(--hours) / 6 * 100%)` label aur gaps ko bhool jaata hai, aur sirf 6 ghante wale din jaanta hai.
- **Blocks par `min-width`.** Chhote blocks ka bhala lagta hai, par phone par hisse bigad jaate hain.
- **Block par side padding.** Block apni padding se patla nahi ho sakta, isliye har ek 0 se nahi, padding se shuru karta hai. Yahan padding andar ke shabdon par hai.

## Poora solution

[[code-tabs]]
