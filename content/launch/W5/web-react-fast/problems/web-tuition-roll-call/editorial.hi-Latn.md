## Idea

Totals ko saare marks chahiye, isliye marks rows ke upar hi rehte hain, aur har tap par `RollCall` chalta hai. Rows ko ye kehna aana chahiye: mera kuch naya nahi, mujhe chhod do. `memo` yahi karta hai. Wo har prop ko pichhle wale se `===` se milata hai. To asli kaam ye hai ki jo row nahi badalti use bilkul wahi props milein.

## Kadam dar kadam

**1. Row ko lapeto, ek baar, component ke bahar.**

```tsx
const Row = memo(StudentRow);
```

**2. Har prop ko dekho.** `student` ek fixed list se aata hai aur `mark` ek string hai: dono theek hain. Do theek nahi hain. `lastFive(…)` har draw par naya array banata hai, aur `giveMark` har draw par naya function hai.

**3. Purani classes ek hi baar padho.** Roll call ke beech wo badalti nahi, isliye unka draw me koi kaam hi nahi:

```tsx
const weeks = new Map(students.map((student) => [student.id, lastFive(student.roll)]));
```

**4. Hamesha ke liye ek function.** `[]` ke saath `useCallback` pehla function rakh leta hai. Ye tabhi sahi hai jab function apne pehle draw wale `marks` use na kare. Isliye taaza marks React se lo:

```tsx
const giveMark = useCallback((id: string, mark: Mark) => {
  setMarks((old) => { … });
}, []);
```

`useReducer` bhi yahi karta hai: uska `dispatch` kabhi nahi badalta, aur reducer ko hamesha taaza state milti hai.

## Kab iska fayda nahi

`shown` aur totals har letter par nikaale jaate hain, 24 naamon ke liye. Isme itna kam waqt lagta hai ki pata bhi nahi chalta, isliye unhe yaad rakhna sirf code badhayega. Value tab yaad rakho jab wo kisi lapete hue component ko milti hai, ya jab use banana sach me slow hai.

## Aam galtiyan

- **`useCallback(…, [marks])`.** Har tap ke baad function naya hota hai, isliye saari rows draw hoti hain. Remark shaant hai, aur lagta hai kaam ho gaya.
- **`[]` aur andar purane `marks`.** Function sirf khaali roll call jaanta hai. Doosra tap pehle ko mita deta hai.
- **Prop me naya array ya object.** Aisa ek bhi ho to `memo` bekaar hai.
- **`key={index}`.** Search karte waqt row 1 koi aur student ban jaati hai, isliye jo rows wahin reh sakti thi wo bhi draw hoti hain.

## Poora solution

[[code-tabs]]
