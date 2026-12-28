Nadipur Today me reporters likhte hain aur editors publish karte hain. Meera reporter hai, par aaj wo editor hai, kyunki Lata ke paas log kam hain. Shaam ko office ye role wapas le leta hai. Meera din bhar signed in rehti hai.

Abhi `/desk` par har koi publish kar sakta hai, aur API ko call karne wala bhi. **Sirf editors publish kar sakein, desk par bhi aur API me bhi.** `lib/publishing.ts` se shuru karo; action, desk, uski list aur API ka route bhi khule hain.

Wahi role ginta hai jo **publish karne ke pal** us person ka hai. `lib/users.ts` ka `findUser` use jaanta hai. Naya role turant lagu hota hai, dono taraf, dobara sign in kiye bina.

**Desk.** Reporters ko waiting stories bina kisi **Publish** button ke dikhti hain. Jab koi purane page par **Publish** dabata hai aur ab editor nahi hai:

- kuch publish nahi hota,
- `role="alert"` wale element me `Only editors may publish` aata hai,
- **Publish** buttons page load ke bina hat jaate hain, aur message rehta hai.

**`POST /api/stories/[id]/publish`**, isi order me check hota hai:

| Case | Status | Jawab |
|---|---|---|
| koi signed in nahi | `401` | `{"error":"Sign in first"}` |
| editor nahi | `403` | `{"error":"Only editors may publish"}` |
| aisi story nahi | `404` | `{"error":"No such story"}` |
| editor | `200` | `{"id":"school-bus","published":true}` |

Try karne ke liye `/as/lata`, `/as/meera` ya `/as/irfan` (reporter) kholo. Office role ko `POST /api/office/roles` se badalta hai, jo taiyaar hai:

`{"person":"meera","role":"reporter"}`

**Example:** Meera ne `/desk` khola hua hai. Office ye line bhejta hai. Wo "Nine boats enter the race" par **Publish** dabati hai, message padhti hai, aur story front page par nahi hoti.
