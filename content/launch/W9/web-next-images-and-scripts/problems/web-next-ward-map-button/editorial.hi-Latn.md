## Code jo button ka intezaar karta hai

File ke upar ka aam `import` map aur uske saare ghar is page ke code me daal deta hai, har reader ke liye. Function ke andar `import("./ward-map")` alag hai: build map ko uski apni files me rakhta hai, aur browser unhe tab maangta hai jab function call hota hai.

`next/dynamic` ka `dynamic()` aise function se component banata hai. Function tab chalta hai jab component pehli baar **draw** hota hai. Isliye `open && <WardMap />` zaroori hai. Map ko hamesha draw karo aur `hidden` ya CSS se chhupao, to page theek dikhta hai, par har reader map ka kharcha phir bhi deta hai. Ye sirf network tab me dikhta hai, ya phone ke bill me.

## Tab tak wahan kya ho

Code aane tak `loading` dikhta hai. Text na ho to slow line par lagta hai ki button ne kuch kiya hi nahi, aur log phir dabate hain. Text ek line ooncha ho to map aate hi neeche ka page uchhalta hai. Isliye text ko map jitna size milta hai.

## Server se door

Client component server par bhi draw hota hai. Button dabane ke baad isse fark nahi padta: server ka kaam kab ka ho chuka. Par `/?map=open` me box shuru se khula hai, aur server wo file chala deta jo `document` aur `window` padhti hai. Reader ko shayad pata bhi na chale, kyonki browser dobara koshish karta hai. Server ka log `document is not defined` se bharta rehta hai. `ssr: false` map ko wahan chhod deta hai aur `loading` wala text bhejta hai. Ye sirf client component me allowed hai.

`dynamic()` ko apne component ke bahar rakho. Andar ho to har draw par ek naya component banega, aur map phir zero se shuru hoga.

[[code-tabs]]

Kaam par ye un cheezon ke liye karo jo badi hain aur kam khulti hain: maps, editors, charts, chat box. Chhoti cheez ke liye alag request bachat se zyada mehngi padti hai.
