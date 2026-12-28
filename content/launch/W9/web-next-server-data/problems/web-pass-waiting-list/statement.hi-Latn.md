Chandni Pass ka trek full hai, aur log seat ka intezaar kar rahe hain. Home page waiting list dikhata hai. Club ka app use `/api/waiting` se padhta hai aur usme naam jodta hai. Dono `lib/waiting.ts` use karte hain.

Office me sab hairaan hain. Jab app naam jodta hai to app ko wo dikhta hai, par page ko kabhi nahi, chahe use kitni baar load karo.

**`lib/waiting.ts` theek karo.** Page, API aur `lib/paper.ts` taiyaar hain. Dono functions `waitingList()` aur `join(name)` bane rahen.

- Poori site ke liye **ek** hi list hai. App jo jodta hai wo agli visit me page par hota hai.
- List office ke darwaaze par lage kaagaz ke teen naamon se shuru hoti hai, jo `readPaper()` deta hai. Jab tak server chal raha hai, kaagaz safalta se sirf **ek** baar padha jaata hai, tab bhi jab pehle do visitors ek hi pal me aayein. Tab koi naam gum nahi hona chahiye.
- Office ka darwaaza band ho to `readPaper()` fail hota hai aur API 503 deti hai. Darwaaza khulte hi agli visit chal jaati hai.
- `join(name)` us insaan ki jagah deta hai, 1 se ginkar. Jo pehle se list me hai uski jagah wahi rehti hai aur wo dobara nahi judta: `join("Anand Kumar")` se `2` milta hai.

`GET /desk` batata hai ki kisi ko kaagaz tak kitni baar bheja gaya: `{"read": 1}`. `POST /desk` `{"locked": true}` ke saath darwaaza band kar deta hai.
