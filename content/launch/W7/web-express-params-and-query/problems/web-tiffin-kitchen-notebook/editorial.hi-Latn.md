## Idea

`:day` address ke ek hisse ke liye hai, do slash ke beech wala. Notebook ko do aur tarah ke address chahiye: ek jisme koi hissa ho ya na ho, aur ek jisme aage kitne bhi hisse aa sakte hain. Express 5 me dono ke liye nishaan hai:

| Route | Kis se match karta hai | Aapko kya milta hai |
|---|---|---|
| `/menus{/:day}` | `/menus` aur `/menus/monday` | `day` `undefined` hai ya `"monday"` |
| `/notes/*path` | `/notes/` ke baad ek ya zyada hisse | `path` hisson ki **list** hai |
| `/notes{/*path}` | `/notes` bhi | tab `path` `undefined` hai |

Yahi list notebook ke andar ka raasta hai, har naam par ek kadam.

## Ek-ek kadam

**1. Menu.** Din nahi diya: sab bhejo. Aisa din jo wahan nahi: `404`.

**2. Chalo.** `notes` se shuru karo. Har naam par ek kadam andar jao. Do cheezein aapko rok sakti hain: aap pehle se ek page par khade ho, ya section me wo naam nahi hai.

**3. Dekho aap kahan khade ho.** Text matlab page, object matlab section. `Object.keys` uske naam deta hai. Ek bhi kadam na ho to aap `notes` par hi khade ho, isliye `/notes` ke liye alag code nahi chahiye.

## Aam galtiyan

- **Test me `place[name] === undefined`.** Har object me aise naam bhi hote hain jo kisi ne likhe nahi, jaise `constructor`. `Object.hasOwn` sirf uske apne naam dekhta hai.
- **Page par `Object.hasOwn`.** Text ke paas bhi kuch apna hota hai: `length`, aur pehle letter ke liye `0`. Isliye pehle dekho ki ye page to nahi.
- **`if (!place)`.** Khaali text false gina jaata hai, aur khaali page bhi page hi hai.
- **`path.split("/")`.** Express 4 me aisa tha, wahan baaki address ek text hota tha. Express 5 me har hissa pehle se alag padha hua hai, aur "1/2 plate" ka `/` safe rehta hai.

## Poora solution

[[code-tabs]]
