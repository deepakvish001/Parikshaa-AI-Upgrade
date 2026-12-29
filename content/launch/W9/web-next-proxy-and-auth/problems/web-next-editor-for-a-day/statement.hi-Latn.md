**Sirf editors publish kar sakein, desk par aur API me.** Abhi `/desk` par har koi publish kar sakta hai, aur API call karne wala bhi. `lib/publishing.ts` se shuru karo; action, desk, uski list aur API ka route bhi khule hain.

Wahi role ginta hai jo person ka **publish karne ke pal** hai, jise `lib/users.ts` ka `findUser` jaanta hai. Naya role turant lagu hota hai, dono taraf, dobara sign in kiye bina.

**Desk.** Reporters ko waiting stories bina **Publish** button ke dikhti hain. Jab koi purane page par **Publish** dabaye aur ab editor na ho:

- kuch publish nahi hota,
- `role="alert"` wale element me `Only editors may publish` aata hai,
- **Publish** buttons page load ke bina hat jaate hain, aur message rehta hai.

**`POST /api/stories/[id]/publish`**, isi order me check:

| Case | Status | Jawab |
|---|---|---|
| koi signed in nahi | `401` | `{"error":"Sign in first"}` |
| editor nahi | `403` | `{"error":"Only editors may publish"}` |
| aisi story nahi | `404` | `{"error":"No such story"}` |
| editor | `200` | `{"id":"school-bus","published":true}` |

Try karne ke liye `/as/lata`, `/as/meera` ya `/as/irfan` (reporter) kholo. Office role ko taiyaar `POST /api/office/roles` se badalta hai:

`{"person":"meera","role":"reporter"}`

**Example:** Meera ne `/desk` khola hua hai. Office ye line bhejta hai. Wo "Nine boats enter the race" par **Publish** dabati hai, message padhti hai, aur story front page par nahi hoti.
