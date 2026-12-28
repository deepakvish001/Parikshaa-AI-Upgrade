Sonpur ke gaon ke office ka ek saadharan HTML page hai jisme do khaali boxes hain. React ko bas yahi do bharne hain. **`start.js` likho, yaani wo file jo React ko shuru karti hai.** Baaki files fixed hain.

- `createRoot` ko `"react-dom/client"` se aur `createElement` ko `"react"` se import karo.
- `createRoot(element)` page ka ek element leta hai aur ek root deta hai. `root.render(...)` us element me draw karta hai aur **uske andar ka sab kuch badal deta hai**. Har root ek hi cheez dikhata hai.

Is file me koi tag mat likho: na `</` ho, na `/>`. Tag bas ek chhota roop hai: `<p className="big">Hello</p>` badal kar `createElement("p", { className: "big" }, "Hello")` ban jaata hai: type, attributes (na hon to `null`), phir jo andar hai, ek ke baad ek. Component ke liye type wo function khud hai, bina quotes ke.

1. **`#hours-box`** me component `OfficeHours` dikhta hai, jo `office-hours.jsx` ka default export hai.
2. **`#notice-box`** me ek `p` dikhta hai jiski class `notice` hai. Uske andar text `Ration card camp on Friday ` hai aur phir ek `strong` jisme `11 am` hai.

Headings, boxes ke aas-paas ke texts aur khud boxes page par bane rehte hain.

**Example.** Baayein box me hai `Monday to Friday 10 am to 5 pm`; `Show Saturday` dabao to `Saturday 10 am to 1 pm`. Daayein box me hai `Ration card camp on Friday 11 am`, samay laal rang me.
