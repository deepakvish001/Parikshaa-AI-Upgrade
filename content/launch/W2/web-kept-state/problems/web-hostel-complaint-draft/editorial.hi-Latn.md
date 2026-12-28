## Idea

Form wo hai jo insaan dekhta hai, draft `localStorage` me uski copy hai. Copy **har key par** banni chahiye, kyunki battery khatm hone se pehle batati nahi. Aur storage sirf text rakhta hai, isliye teeno values ek JSON bankar jaati hain.

## Kadam-kadam

**1. Har key par save karo.** Har field ka `input` event upar form tak jaata hai. Wahan ek listener teeno ko sunta hai, list ko bhi:

```js
form.addEventListener("input", () => {
  const draft = { room: room.value, kind: kind.value, details: details.value };
  localStorage.setItem(KEY, JSON.stringify(draft));
});
```

Har baar poora draft save karo. Wo chhota hai, aur kabhi aadha purana aadha naya nahi ho sakta.

**2. Page khulne par bharo.** Draft na ho to `getItem` `null` deta hai, isliye pehle poochho:

```js
const saved = localStorage.getItem(KEY);
if (saved !== null) {
  const draft = JSON.parse(saved);
  room.value = draft.room;
  kind.value = draft.kind;
  details.value = draft.details;
}
```

List ki `value` set karne se us value wala option chun liya jaata hai.

**3. Bhejne ke baad safai karo.** Form khaali hone se pehle message me room use karo, phir key hatao:

```js
statusLine.textContent = `Complaint sent for room ${room.value}`;
form.reset();
localStorage.removeItem(KEY);
```

## Aam galtiyan

- **`change` sunna.** Text field me wo sirf field chhodne par aata hai. Tab lamba "Tell us more" text theek usi waqt jaata hai jab sabse zyada dukhta hai.
- **Draft na hone par `draft.room` padhna.** `JSON.parse(null)` `null` deta hai, aur agli line pehli hi visit par error hai.
- **List bhool jaana.** Likhi hui do fields lautti hain, aur choice phir "Choose one" kehti hai.
- **Bhejne ke baad draft rakhna.** Agli visit par purani complaint wahin khadi hai, aur koi use do baar bhej deta hai.

## Poora solution

[[code-tabs]]
