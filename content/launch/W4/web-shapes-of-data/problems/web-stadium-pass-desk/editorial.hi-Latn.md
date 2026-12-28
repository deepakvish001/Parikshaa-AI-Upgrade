## Idea

Same fields ki teen copies ek din alag ho hi jaati hain: yahan ek me `holder` likha hai, doosri me `gate: string`. Saanjha hissa ek baar likho aur baaki types usi se banao. Phir `Pass` me kiya badlav sab tak pahunchta hai.

## Kadam dar kadam

**1. Pehla error padho.** `Property 'duty' does not exist on type 'BothPass'` error `back` me hai. `|` ke saath pass staff ka hai **ya** press ka, aur press pass me `duty` nahi hota. Desk ko dono ek saath chahiye, isliye nishaan `&` hai.

**2. Saanjha hissa ek baar likho.** `Pass` ko milte hain `name` aur `gate`. Baaki unhe le lete hain aur apna field jodte hain:

```ts
interface StaffPass extends Pass {
  duty: string;
}
```

Agar `gate: string` chhod do, `StaffPass` me, to compiler kehta hai `Interface 'StaffPass' incorrectly extends interface 'Pass'`. Jo copy alag ho gayi thi wo turant pakdi jaati hai.

**3. Laal lines ke peeche chalo.** `pass.holder` ki jagah `front` me `pass.name` aata hai. `join` me ab error kehta hai ki `paper` nahi hai: sirf staff pass ki copy dono wala pass nahi hai.

**4. Dono objects jodo.** Dono ko ek naye object me spread karo. Jo field dono me ho, usme baad wala jeetta hai, isliye staff pass aakhir me aata hai:

```ts
return { ...press, ...staff };
```

## Aam galtiyan

- **`{ ...staff, ...press }`.** Types khush hain, kyunki gate to gate hai. Par Sunday ko press ka gate jeet jaata hai.
- **Ek bada type, jisme `duty?` aur `paper?` hon.** Tab bina duty ka staff pass bhi chal jaata hai, aur kisi ko pata nahi chalta.
- **`as BothPass`.** Error gayab, aur page par `paper: undefined` chhapta hai.

**`type` ya `interface`?** Objects ke liye dono chalte hain. Shabdon ki choice, jaise `Gate`, sirf `type` ho sakti hai.

## Poora solution

[[code-tabs]]
