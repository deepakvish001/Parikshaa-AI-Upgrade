## Idea

Teen variables, har ek ki do values: aath jodiyan banti hain, aur is page ke liye sirf chaar ka matlab hai. Baaki chaar hi bugs hain: error ke saath report, "Loading" ke saath report. Unhe ek-ek karke mat roko. Aisa type chuno jisme wo likhe hi na ja sakein.

## Kadam dar kadam

**1. Pehla error padho.** `'chosen' is possibly 'null'` "Loading" wale text par hai. Tum jaante ho ki loading ke samay kuch chuna ja chuka hai. Variables ye nahi kehte.

**2. Screens ko naam do, aur har ek ko wahi do jo uske paas hai.**

```ts
type Screen =
  | { step: "empty" }
  | { step: "loading"; test: Test }
  | { step: "failed"; test: Test }
  | { step: "open"; test: Test; report: Report };
```

`report` ek hi jagah hai. Open se loading par jaate hi purani report apne aap chhoot jaati hai: `report = null` kisi ko yaad nahi rakhna.

**3. Ek hi darwaza.** `show(next)` variable set karta hai aur page banata hai. Dono kabhi alag nahi ho sakte, aur status line, jise screen reader bolta hai, hamesha wahi kehti hai jo panel dikhata hai.

**4. Der se aaye jawab.** Har baar kholne par apna naya loading object banta hai. Jawab aane par `screen === mine` poochta hai ki kya wahi object abhi bhi wahan hai. Kisi ne doosra test chun liya to nahi hai, aur jawab chhod diya jaata hai. Wahi line der se aayi failure ko bhi chhod deti hai.

**5. Focus.** `Try again` khud page se hat jaata hai. Pehle focus ko test ke button par le jao, warna keyboard wale ko page ke upar se phir shuru karna padta hai.

## Aam galtiyan

- **Purani report ko `last` me saath le jaana**, taaki panel khaali na lage. Ab galat values doosre test ke naam ke neeche hain. Lab me ye khatarnaak hai.
- **Jawab ko bina pooche dikhana.** Tez jawabon me kisi ko pata nahi chalta. Thyroid zyada time leta hai aur Blood sugar ke upar aa jaata hai.
- **Focus bhool jaana.** Mouse se sab theek lagta hai.
- **Ek shape jisme `test?` aur `report?` hain, aur har jagah `!`.** Ye purana page hi hai naye kapdon me: har ghaalmel phir allowed hai.

## Poora solution

[[code-tabs]]
