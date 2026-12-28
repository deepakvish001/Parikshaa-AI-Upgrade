Contest ki subah ek volunteer Lake Road ki har rangoli likhta hai. Form bana hua hai, par **Add entry** se page bas phir load ho jaata hai. **`entry-form.jsx` me component `EntryForm` ko chalao.** Baaki files fixed hain.

`EntryForm` ko ek prop milta hai, `onAdd`. Use ek object ke saath call karo, `{ title, house }`, dono text. Phir page entry ko list me daalta hai aur use agli jagah deta hai.

Form ko ye karna hai:

- **Add entry** dono fields me jo hai use jodta hai. Kisi bhi field me **Enter** bhi yahi karta hai.
- Page na kabhi phir load hota hai, na kahin jaata hai, tab bhi jab kuch juda nahi.
- Dono text ke shuru aur aakhir ke spaces kat jaate hain.
- Rangoli name ya House number khaali ho ya usme sirf spaces hon, to kuch nahi judta. Fields me jo likha tha wo rehta hai.
- Entry ke baad dono fields khaali hain aur caret **Rangoli name** me hai, agli entry ke liye taiyaar.

Labels, fields ke names aur button ka text waise hi rakho.

**Example.** `Peacock` aur `12` likho, phir Add entry dabao: list me `Place 1: "Peacock" (house 12)` aata hai aur ginti `Entries: 1` hoti hai.
