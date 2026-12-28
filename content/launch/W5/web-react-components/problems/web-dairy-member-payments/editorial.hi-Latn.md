## Idea

Page ko chaar chhoti cheezein yaad rakhni hain: sort, village, chune hue logon ki ids aur paid logon ki ids. Baaki sab har draw par inhi se nikalta hai: rows, upar wala box aur sum. Tab koi do cheezein alag baat nahi keh sakti.

## Kadam dar kadam

**1. Copy ko sort karo, hamesha register se shuru karke.**

```tsx
const sign = sort.direction === "ascending" ? 1 : -1;
return [...members].sort((a, b) => sign * compare(a, b, sort.by));
```

`sort` usi array ko badalta hai jis par wo chalta hai, isliye pehle copy. Barabar rows ko wo unke pehle wale order me chhodta hai. Hum hamesha `members` se shuru karte hain, isliye wo register ka order hai. `sign` tulna ko ulta karta hai, bani hui list ko nahi: barabar rows ke liye wo 0 hi hai, isliye wo nahi ulatti. `localeCompare` `iqbal` ko Dattu aur Lata ke beech rakhta hai, jahan log use dhoondhte hain.

**2. Ids yaad rakho, na jagah na naam.** Jagah har sort par badalti hai, aur do members ka naam Sunita Patil hai. Ids ka set hamesha sahi rehta hai.

**3. Do lists alag rakho.** `open` me dikh rahi wo rows hain jinhe paise dene baaki hain: upar wala box ise padhta hai aur isi par kaam karta hai. `toPay` saare `members` se banta hai: sum ko chhupe hue logon ko bhoolna nahi hai.

**4. `indeterminate` element par set karo.** Ye box ki property hai, aur HTML me iska koi attribute nahi hai. Ek `ref` function ko har draw ke baad element milta hai:

```tsx
ref={(box) => {
  if (box) box.indeterminate = ticks > 0 && !all;
}}
```

**5. Focus Pay chosen par rakho.** Paise dene ke baad koi chuna nahi hota. Jo button usi pal `disabled` ho jaaye wo keyboard ki jagah kho deta hai. `aria-disabled` wahi baat kehta hai aur jagah bacha leta hai. Khaali set ke saath pay karne se kuch nahi badalta.

## Aam galtiyan

- **Jagah se chunna.** Ek baar sort karo, aur tick kisi aur member par hai aur paise use milte hain.
- **Usi array ko baar baar sort karna.** Pehla order kho jaata hai, aur barabar rows waise khadi hain jaise pichhle sort ne chhodi thi.
- **"All" chhupi rows ko bhi le leta hai.** Tum ek village ke liye dabate ho aur teen ko paise dete ho.
- **Asli checkbox par `aria-checked="mixed"`.** Box phir bhi khaali dikhta hai: dash sirf `indeterminate` banata hai.

## Poora solution

[[code-tabs]]
