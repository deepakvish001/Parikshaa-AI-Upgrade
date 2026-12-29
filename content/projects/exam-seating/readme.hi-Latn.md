Exam ka seating plan: room, student, aur kaun kahan baithega.

**Aap `{{main}}` badalte ho aur apni files jodte ho; aur kuch nahi.** Tables aur files aapka design hai. Restart ke baad bhi sab rehta hai.

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /rooms`, `room`, `floor`, `rows`, `columns` ke saath | `201`, wahi chaar field | `409` `room_exists` |
| `POST /students`, `students` ke saath: ek list, har ek me `student`, `subject` aur, agar seedhi mushkil hai, `ground`: `true` | `201`, `added`: kitne | `409` `student_exists`: koi pehle se hai ya list me do baar hai. Tab ek bhi nahi judta |
| `POST /seating` | `200` aur plan, jab bina seat wale sab niyam se baith chuke | |
| `GET /seating` | `200` aur plan | |
| `POST /rooms/:room/close` | `200` aur plan, jab is room ke student phir se baith chuke | `404` `no_such_room`, `409` `already_closed` |

Plan me do list hain, dono `student` ke kram me. `seats`: har ek me `student`, `room`, `seat`. `without`: har ek me `student`, `reason`. Seat matlab row aur column, `"2-3"`. Naam text ki tarah milaye jaate hain, isliye `S10` pehle aata hai aur `S2` baad me.

## Niyam

1. **Pehle kaun.** Jinhe ground floor chahiye, phir baaki sab. Dono group me `student` ke kram se.
2. **Kaunsa room.** Jise ground floor chahiye wo floor 0 par baithta hai aur kahin nahi. Baaki sab sabse upar ke floor se shuru karke neeche aate hain. Ek floor ke room naam se chalte hain, a se z.
3. **Kaunsi seat.** Pehle row 1, har row me pehle column 1. Student ko pehle aise room ki pehli khaali seat milti hai jahan baithna allowed hai.
4. **Padosi** hain baayein, daayein, aage aur peeche, usi room me. Unka subject kabhi ek nahi hota. Kone se kona chalta hai.
5. Jiske paas seat hai uski rehti hai. `POST /seating` sirf bina seat walon ko baithata hai, der se aaye student ko bhi. Kisi ke liye koi nahi hilta.
6. Band room phir kabhi use nahi hota. Jo wahan baithe the unki seat jaati hai, aur phir bina seat wale sab niyam 1 ki tarah baithte hain. Baaki sab wahin rehte hain.
7. **Seat nahi.** `reason` wo hai jo us student ki baari par dikha:

| `reason` | Kab |
|---|---|
| `"no_ground_room"` | Student ko ground floor chahiye, aur wahan koi khula room nahi |
| `"no_free_seat"` | Jin rooms me student baith sakta hai unme koi seat khaali nahi |
| `"same_subject_beside"` | Wahan seat khaali hain, par har ek ka koi padosi usi subject ka hai |
| `"not_seated_yet"` | Pichhli seating ke baad joda gaya |

8. Jab bhi student ko seat milti hai, ek slip chhapti hai, aur sirf tabhi, chahe kai log ek hi pal me button dabayein.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{db_run}}`, `{{db_all}}` | SQLite file par ek statement chalate hain. Pehla batata hai kitni row badli, doosra rows deta hai |
| `{{print}}` | `student`, `room`, `seat` ki list ke har ek ke liye slip chhapta hai. Thoda samay leta hai, aur slip wapas nahi bulayi ja sakti |
