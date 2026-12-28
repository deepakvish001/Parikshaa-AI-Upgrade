## Sach ke upar ek andaza

Server ki list `duties` me aati hai. `useOptimistic(duties, change)` dikhane ke liye doosri list deta hai: server wali, aur uske upar wo saare badlav jo abhi raaste me hain. Action khatam hone par React andaza chhod deta hai aur phir `duties` dikhata hai. Tab tak action nayi list la chuka hota hai. Isliye do ant hain, aur dono ke liye koi code nahi:

- ho gaya: nayi list wahi kehti hai jo andaza tha, aur sirf ` (saving…)` hat jaata hai;
- mana hua: nayi list wo kehti hai jo ab sach hai, `3 of 3`.

`useState` ki copy me badlav tumhe khud wapas lena padta hai. Poore board ki purani tasveer wapas rakhoge to beech me hua doosra badlav bhi mit jaayega. Bhool gaye to page jhooth bolega.

## Form ki jagah button

Form ka `action` apne aap transition me chalta hai. `onClick` me call kiya hua action nahi. `startTransition(async () => …)` React ko batata hai ki kaam kahan shuru aur kahan khatam hota hai, aur andaza theek utni hi der rehta hai.

`await` ke baad set ki hui state us transition ka hissa nahi rehti, isliye `setProblem` ko apna alag `startTransition` milta hai. Tab message aur sachchi row saath aate hain.

[[code-tabs]]

## Kab use karein

Un badlavon ke liye jo lagbhag hamesha ho jaate hain: like, tick, list me jagah. Payment ke liye nahi: wahan logon ko dikhna chahiye ki jawab ka intezaar hai.
