## Idea

Form me chhe choices hain, aur slip ko sab chahiye. Isliye wo ek hi object me saath rehti hain. Har field ka ek `name` hai jo us object ki key bhi hai. Phir ek hi handler har field ke kaam aata hai, kyunki event batata hai ki wo kis field se aaya.

## Kadam dar kadam

**1. Pehli values ek baar likh do.** Shuru me wahi form bharti hain, aur baad me Start again ke kaam aati hain.

```jsx
const start = { name: "", pilgrims: "2", room: "Fan room", arrival: "Morning", ground: false, blankets: false };
```

**2. Sabke liye ek handler.**

```jsx
function change(event) {
  const { name, type, value, checked } = event.target;
  setForm({ ...form, [name]: type === "checkbox" ? checked : value });
}
```

`...form` saari choices copy karta hai, aur `[name]` unme se ek ko badal deta hai. Square brackets ka matlab hai: `name` me jo text hai use key banao.

**3. Har field ko uski state do.** Text, number aur select `value` lete hain. Checkbox `checked` leta hai, jo true ya false hai. Radio button ki `value` fixed hoti hai, aur wo poochhta hai ki kya wahi chuna gaya hai:

```jsx
checked={form.arrival === "Morning"} onChange={change}
```

**4. Slip banao.** Un hisson se shuru karo jo hamesha hote hain. Baaki do tabhi jodo jab wo tick hon. `join(", ")` commas ko sahi jagah rakhta hai.

**5. Start again** bas `setForm(start)` hai. Har field peeche aata hai, kyunki har field apni state wahin se leta hai.

## Aam galtiyan

- **Checkbox ka `value`.** Wo `on` hota hai, tick ho ya na ho. Pehla tick chalta hua lagta hai, par box se tick kabhi hat nahi sakta.
- **`{ ...start, [name]: value }`.** Ye pehli values copy karta hai, abhi wali nahi. Har badlav pichhle badlav phenk deta hai.
- **Radio buttons par `defaultChecked`.** Wo sirf pehli baar draw hote waqt gina jaata hai. Start again ke baad slip Morning kehti hai aur form Evening dikhata hai.
- **`form.pilgrims === 1`.** Number field bhi text hi deta hai. `"1"` aur `1` ek nahi hain, isliye slip `1 pilgrims` kehti hai.

## Poora solution

[[code-tabs]]
