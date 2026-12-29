**Draft ko sirf wahi reporter padh ya delete kar sake jisne use likha (`reporterId`).** Ye `lib/drafts.ts` me karo aur jahan bhi zaroorat ho. Site me checks pehle se hain (`proxy.ts` cookie maangta hai, `/drafts` ka layout poochta hai ki kaun signed in hai), phir bhi saathi draft padh leta tha. Proxy, layout aur raw store `lib/draft-store.ts` mat badlo. `lib/person.ts` ka `currentPerson()` signed-in reporter deta hai, ya `null`.

| Request | Apna draft | Saathi ka draft, anjaan id |
|---|---|---|
| `/drafts/[id]` | draft | `404`, page "No such draft" |
| `GET /api/drafts/[id]` | `200`, saath `id`, `title`, `text` | `404`, saath `{"error":"No such draft"}` |
| `DELETE /api/drafts/[id]` | `204`, draft gaya | wahi `404`, draft rehta hai |

- `/drafts` sirf apne drafts dikhata hai. Ek bhi na ho to "You have no drafts."
- Kisi jawab se pata nahi chalta ki is address par saathi ka draft hai ya nahi.
- Session ke bina, ya khatam session ke saath, API wahi `404` deta hai.
- **Kisi jawab me aise draft ka title ya text nahi hota jo reader ka apna nahi.** Server jo bhi bhejta hai wo sab ginta hai, sirf jo dikhta hai wo nahi.

Try karne ke liye `/as/meera`, `/as/irfan`, `/as/lata` ya `/as/nobody` kholo.

**Example:** Irfan Meera ka draft `/drafts/ferry-fares` kholta hai aur use "No such draft" milta hai.
