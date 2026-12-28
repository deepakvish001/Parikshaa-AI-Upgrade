## Idea

Is brief ki har mushkil line ek hi baat poochhti hai: **in answers ko kaun se steps chahiye?** Next, Back, `Step 2 of 5`, aakhri list aur price, sabko yahi jaanna hai. To iska jawaab ek baar do, ek function me, aur state me sirf wo rakho jo nikaala nahi ja sakta: answers aur khula hua step.

## Kadam dar kadam

**1. Raasta, answers se.**

```ts
export const pathOf = (answers: Answers) =>
  steps.filter((step) => needed[step.id]?.(answers) ?? true);
```

Jo chaar steps hamesha nahi aate, `needed` me unme se har ek ka chhota sa rule hai. Kitchen ko Wedding chahiye **aur** hall me cooking bhi, kyunki purana `In the hall` answers me ab bhi pada ho sakta hai.

**2. Kuch mitaaya nahi jaata.** List aur price `pathOf(answers)` se guzarte hain, saare answers se kabhi nahi. Meeting chunte hi wedding ke gas cylinders ginti se nikal jaate hain, aur family laut aaye to wo phir wahin milte hain.

**3. Do tarah ka Next.** Seedhe raaste par ye agla step hai. Change ke baad ye wo pehla step hai jo abhi sahi nahi:

```ts
const open = path.find((step) => wrongIn(step, answers).length > 0);
go(changing ? (open?.id ?? "look") : path[place + 1]!.id);
```

`changing` ko Change chaalu karta hai aur Look over band. Change ne naye steps khole hon to `find` unse khud mil jaata hai.

**4. Steps ke beech ek hi darwaza.** Har chaal `go` se hoti hai: wo step kholta hai aur errors khaali karta hai, aur drawing ke baad heading par focus jaata hai. `Booked` bhi jaane ki ek aur jagah hai.

## Aam galtiyan

- **Saare answers ginna.** Meeting gas ke paise deti hai.
- **Next hamesha ek step aage.** Phone number theek karne ke liye poora raasta phir chalna padta hai.
- **Next seedhe Look over par.** Meeting se Wedding ho gayi, aur guests kisi ne nahi poochhe.
- **Sirf raaste ke answers khaali karna.** Agle insaan ko kisi ajnabi ke guests milte hain.
- **Back bina `type="button"` ke.** Enter key form ka pehla submit button dabaati hai, aur tab wo Back hota hai.

## Interview me

Das minute `rules.ts` ko do aur table ko code ki tarah bolkar sunao. Phir seedha raasta, phir errors, phir Look over. Change aur focus aakhri pandrah minute ke liye chhodo: ek `go` ke saath dono kuch hi lines hain. Interviewer dekhta hai ki tum state me kya daalte ho. Price ya steps ki ginti wahan hai to agla sawaal chubhega.

## Poora solution

[[code-tabs]]
