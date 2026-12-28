## Idea

Form ek cheez hai, paanch alag fields nahi. Jab wo bheja jaata hai to `submit` event **form** par aata hai, aur `FormData` har named field ek saath de deta hai. Har field dhoondhne ke liye alag line likhne ki zaroorat nahi.

## Kadam-kadam

**1. Form ko suno.**

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();
```

`submit` button se bhi aata hai aur Enter se bhi, aur tabhi jab browser `required` fields se khush ho. `preventDefault()` browser ka apna bhejna rokta hai. Uske bina asli page dobara load hota hai aur board khaali ho jaata hai.

**2. Values padho.**

```js
const data = new FormData(form);
const places = data.getAll("place");
```

`get("thing")` ek value deta hai. Boxes ka name ek hi hai, isliye unhe `getAll` chahiye: tick kiye hue boxes ki list, page ke order me. Koi tick na ho to list khaali hai, aur `places.length === 0` doosra text chunta hai.

**3. Slip banao.** Chhota function `line` `textContent` ke saath ek `<p>` banata hai, aur `slips.prepend(slip)` slip ko sabse upar rakhta hai.

**4. Agle ke liye taiyaar ho jao.** `form.reset()` wahi wapas laata hai jo HTML me tha, isliye `The desk` phir chuna hua hai. Pehle padho, reset baad me. Phir `thing.focus()`.

## Aam galtiyan

- **`preventDefault()` nahi.** Slip palak jhapakne tak dikhti hai, phir page dobara load hota hai aur wo gayab.
- **Button par `click`.** Theek lagta hai, Enter ke saath bhi. Lekin click browser ki jaanch se pehle aata hai, isliye khaali form bhi slip jod deta hai.
- **Boxes ke liye `get`.** Tick Canteen aur Library par hai, slip kehti hai sirf `Seen at Canteen`.
- **Reset nahi kiya.** Agle student ko purane jawab milte hain aur wo unhe phir bhej deta hai.
- **Type kiye text ke liye `innerHTML`.** `<b>Red</b>` bold ho jaata hai aur tags gayab. Asli site par koi ajnabi isi raaste se script chala sakta hai.

## Poora solution

[[code-tabs]]
