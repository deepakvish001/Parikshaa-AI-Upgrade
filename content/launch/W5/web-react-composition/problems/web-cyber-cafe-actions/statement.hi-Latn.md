Ek cyber cafe ka counter page har dabane wali cheez ke liye ek hi part use karta hai, `Action`. Abhi wo sirf shabd draw karta hai. **`action.jsx` me `Action` likho.** Baaki files fixed hain; har use `counter.jsx` me dikhta hai.

- **Link ya button.** `href` ho to wo `a` hai. Na ho, ya `href` `undefined` ho, to wo `button` hai.
- **Button ka type `button` hai**, jab tak page doosra `type` na de: form sirf Send to the printer bhejta hai. Link ko koi `type` nahi milta.
- **Class.** Class `action` hamesha hoti hai, aur uske baad page ka `className`, agar ho: `action danger`. Na ho to bas `action`.
- **Page aur jo bhi deta hai** wo bhi element par hota hai: `onClick`, `disabled`, `id`, `target`, `rel`, `download`, `aria-*`.
- **`ref`** bhi ek prop hai. Page usse focus ko usi element par rakhta hai. Session khatam karne wale sawaal ka jawab dene ke baad focus us action par lautta hai jisne sawaal pucha tha.

**Example.** One more, One more, One less, Send to the printer: line kehti hai `Sent: 2 pages for seat 4, ₹10`, aur aakhri press se pehle `Nothing sent yet`. End the session, phir No, go on: sawaal hat jaata hai aur focus End the session par hota hai.
