Subah chhe baje poora town Nadipur Today ka front page kholta hai. Har visit sab kuch naye sire se padhta hai, ek ke baad ek, aur river office ke jawab tak kuch nahi dikhta: aaj 100 ms, bure din kai seconds.

**`/` ko subah ke liye taiyaar karo**, `app/page.tsx`, `app/desk/actions.ts` aur `app/api/publish/route.ts` me. Files jod sakte ho.

| Page ka hissa | Kitna taaza |
|---|---|
| **Top headlines**, sab readers ke liye same | Store se ek baar padho, phir headline publish hone tak rakho |
| Greeting aur **Saved for later**, jo ek reader ke hain | Har visit par naye sire se padho |
| **River** | Har visit par naye sire se poocho |

**Headlines do darwaazon se publish hoti hain**: `/desk` ka form (server action), aur `POST /api/publish`, jise printing house call karta hai. Dono ke baad theek agle visitor ko nayi headline sabse upar dikhti hai. Wo visit store ko ek baar padhta hai, uske baad wale nahi.

**Ek reader ka naam aur saved list kisi aur tak kabhi nahi pahunchte**, na ek ke baad ek aane par, na tab jab kai log ek hi pal me maangein. Reader ne abhi jo story save ki, wo agle visit par hoti hai.

**River kisi ko nahi rokta.** Server page ko tukdon me bhejta hai. Pehle me greeting, headlines, saved list, aur river ki jagah text `Asking the river office…` hota hai. Jawab baad me aakar uski jagah leta hai.

**Page par aaj jo hai wo rehta hai**: `Good morning, Meera Joshi`, ya koi signed in na ho to `Good morning`. Paanch headlines, sabse nayi pehle. Khaali list par `Nothing saved yet`, aur bina reader ke `Sign in to save stories`. River office se `2.4 m at the ghat, falling`. `POST /api/publish` 201 aur headline lautata hai.

**Ye kaise dikhega**

- `GET /api/counts` batata hai ki server start hone ke baad stores ne kya gina: `{"headlineReads": 1, "savedReads": 2, "riverAsked": 4}`. `/` ke chaar visits ke baad yahi sahi numbers hain: Meera, Irfan aur do bina sign in wale.
- `<html data-first-piece="…">` me wo text hai jo pehla tukda aane par `<main>` me tha.
- `/as/meera`, `/as/irfan` aur `/as/lata` sign in karte hain, `/as/nobody` sign out.
- `POST /api/saved` me `{"title": "…"}` signed in reader ke liye story save karta hai.

Project me Cache Components nahi hain, isliye `"use cache"` yahan nahi chalta.

Example: Irfan page padh chuka hai. Printing house `{"title": "Free bus rides on Sunday", "ward": "Tekdi"}` bhejta hai. Phir Meera aati hai. Use wo headline sabse upar aur apni do saved stories dikhti hain, aur `headlineReads` 2 hai.
