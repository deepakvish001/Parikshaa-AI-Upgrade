## Idea

Page ek chhoti si baat sach hone se pehle keh deta hai: pledge dikh raha hai jabki kisi ne use save nahi kiya. Ye theek hai jab tak page wapas ja sake. Isliye do cheezein alag rakho: **server ne kya answer diya**, aur **uske upar abhi kya rakha hai**.

## Kadam dar kadam

**1. Sach aur uske upar ki parat.** `answered` me save hue aur fail hue pledges hain. `useOptimistic` raaste wale pledges uske upar rakhta hai, aur actions khatam hone par React us parat ko khud hata deta hai.

**2. Har pledge ka ek number.** Naam ek jaise ho sakte hain, aur server kisi bhi order me answer deta hai. Number hi key hai, wahi batata hai ki answer kis pledge ka hai, aur usse sort karne par pledge karne ka order milta hai.

**3. Do ek saath hon to trap.** React ek saath chalne wale actions ko baandh deta hai: pehle ki parat doosre ke khatam hone tak rehti hai. Utni der save hua pledge do baar dikhta, ek baar saved aur ek baar being sent. Isliye parat usi number wale answer ke liye hat jaati hai:

```tsx
list.some((one) => one.no === entry.no) ? list : [...list, entry]
```

Fail hue pledge ka answer bhi rakha jaata hai, isliye uski row turant hat jaati hai.

**4. Answers sabse nayi list par bante hain.** `setAnswered((list) => …)` ko abhi wali list milti hai. `[...answered, entry]` bhejne ke waqt wali list leta, aur beech me aaya hua bhool jaata.

**5. Fields ko fail hone par dekho,** bhejne ke waqt nahi. Refs wahi padhte hain jo abhi likha hai, isliye kisi ka aadha likha naam nahi khota.

## Ek aur tareeka

Ek reducer aur ek list, jisme har row `sending` hai ya saved. Na parat, na trap: wo number se jodta, mark karta ya hataata hai. Kai pledges ek saath hon to ye utna hi achha hai.

## Aam galtiyan

- **Row ko naam se hataana.** Asha ka pehla pledge bhi saath chala jaata hai.
- **Answer aane par list me jodna.** Rows ki jagah badal jaati hai.
- **Fields ko hamesha wapas bharna.** Agle padosi ka likha hua chala jaata hai.

## Poora solution

[[code-tabs]]
