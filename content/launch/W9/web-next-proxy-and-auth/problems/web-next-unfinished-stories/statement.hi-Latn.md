Nadipur Today ke reporters apni adhoori stories `/drafts` par rakhte hain. Aaj subah Irfan ne Meera ke draft ka ek sentence padhkar sunaya, jabki site me "check hai". Do hain: `proxy.ts` cookie maangta hai, aur `/drafts` ka layout poochta hai ki kaun signed in hai.

**Draft ko sirf wahi reporter padh ya phenk sakta hai jisne use likha (`reporterId`).** Aisa karo, `lib/drafts.ts` me aur jahan bhi zaroori ho. Proxy, layout aur raw store `lib/draft-store.ts` waise hi rehte hain. `lib/person.ts` ka `currentPerson()` signed-in reporter deta hai, ya `null`.

| Request | Apna draft | Saathi ka draft, anjaan id |
|---|---|---|
| `/drafts/[id]` | draft | `404`, page "No such draft" |
| `GET /api/drafts/[id]` | `200`, saath me `id`, `title`, `text` | `404`, saath me `{"error":"No such draft"}` |
| `DELETE /api/drafts/[id]` | `204`, draft chala gaya | wahi `404`, draft rehta hai |

- `/drafts` sirf apne drafts dikhata hai. Ek bhi na ho to likha hota hai "You have no drafts."
- Kisi jawab se ye pata nahi chalta ki is address par saathi ka draft hai ya nahi.
- Session ke bina, ya khatam ho chuke session ke saath, API wahi `404` deta hai.
- **Kisi jawab me aise draft ka title ya text nahi hota jo reader ka apna nahi hai.** Matlab server jo kuch bhi bhejta hai, sirf wo nahi jo dikhta hai.

Try karne ke liye `/as/meera`, `/as/irfan`, `/as/lata` ya `/as/nobody` kholo.

**Example:** Irfan Meera ka draft `/drafts/ferry-fares` kholta hai aur use "No such draft" milta hai. Meera use pehle ki tarah padhti hai.
