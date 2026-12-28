## Idea

Purana register har baat do baar kehta hai. Kaatne se pehle har state ke baare me poochho: **ye kise chahiye?** Likha jaa raha text aur uska error ek hi batch ke kaam ke hain. Lists batch ke bhi kaam ki hain aur poore pool wali line ke bhi. Isi se tay hota hai ki kaun kahan rahega.

## Kadam dar kadam

**1. Data se ek card.** Early lap aur Evening dip me jo bhi alag hai, wo pehle se `batches` me hai:

```tsx
{batches.map((batch) => (
  <BatchCard key={batch.id} batch={batch} list={lists[batch.id] ?? nobody} onAdd={add} onTakeOut={takeOut} />
))}
```

Paanchwa batch phir `batches.ts` me bas ek aur line hai. Koi check ye nahi aazma sakta, par interviewer poochhega.

**2. Text aur error neeche** card me jaate hain. Ab likhne par ek hi card draw hota hai.

**3. Lists upar** ek hi state me rehti hain, batch ki id se. Kaun swim karta hai aur kaun wait, ye nikaala jaata hai:

```tsx
const swimming = list.slice(0, batch.limit);
const waiting = list.slice(batch.limit);
```

Koi jaaye to pehla wait karne wala apne aap upar aa jaata hai. Poora pool unhi lists ka jod hai.

**4. Baaki cards ko mat chhedo.** Add register ko badalta hai, isliye wo chaaron cards draw karta hai. `memo(BatchCard)` us card ko chhod deta hai jiske props wahi hain. Iske liye `add` aur `takeOut` wahi functions rehne chahiye (`useCallback`), aur khaali batch ko hamesha wahi khaali list milni chahiye, `nobody`.

## Aam galtiyan

- **Saara text register me.** Ek saajha `name` chaar fields bhar deta hai, aur har key sabko draw karti hai.
- **Totals apni alag states me.** Asha jaati hai, Chini upar aati hai, aur total dono me se ek ko bhool jaata hai.
- **`place <= limit`.** Places 0 se shuru hoti hain, isliye ek zyada swim karta hai.
- **Har baar naye function ke saath `memo`.** Card ko har drawing me kuch naya milta hai, isliye kuch bhi nahi chhoota.

## Interview me

Paanch minute padhne ko do aur batao ki kya kahan le jaoge. Pehle chaar cards chalao, phir limit aur waiting, phir errors aur focus. Meter sabse aakhir me dekho: state sahi jagah ho to karne ko kam hi bachta hai. Interviewer yahi order dekhta hai, aur aisa batwara jo data ke hisaab se ho, lines ki ginti ke hisaab se nahi.

## Poora solution

[[code-tabs]]
