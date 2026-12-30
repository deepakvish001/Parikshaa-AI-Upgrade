Student hostel ke mess me apna khaana book karte hain. Meal bhar jaaye to wo waiting line me khade hote hain, aur line apne aap aage badhti hai.

Server har request padhta hai aur use `{{main}}` ke `{{handle}}` ko deta hai. **Aap `{{main}}` badalte ho, aur apni files jod sakte ho.** Kaun si table banani hai, ye aapke haath me hai.

## Ise kya karna hai

| Request | Sahi jawab | Mana |
|---|---|---|
| `POST /meals`, `id`, `seats`, `cutoff` ke saath | `201`, wahi teeno | `409` `meal_exists` |
| `POST /meals/:id/bookings`, `student`, `guests` ke saath | `201`, `student`, `guests`, `state`: `"booked"` ya `"waiting"`, `place`: waiting line me pehle ka 1, booked ho to 0 | `404` `no_such_meal`, `404` `no_such_student`, `400` `bad_guests`, `410` `too_late`, `409` `already_booked` |
| `DELETE /meals/:id/bookings/:student` | `200`, `moved`: jin student ko isse seat mili, order me | `404` `no_such_meal`, `410` `too_late`, `404` `no_such_booking` |
| `GET /meals/:id` | `200`, `id`, `seats`, `cutoff`, `free`, aur do list `booked` aur `waiting`, har entry me `student` aur `guests` | `404` `no_such_meal` |
| `GET /meals/:id/cook` | `200`, `plates`, `veg`, `egg`, `jain` | `404` `no_such_meal` |

Mana karna matlab `error` me uska shabd. Kai lagte hon to wo bolo jo yahan pehle likha hai.

## Niyam

1. Ek meal ke liye student ki ek booking hai. Party matlab student aur 0, 1 ya 2 `guests`, aur har ek ki ek seat. `guests` na aaye to wo 0 hai. Koi aur number, ya poore meal se badi party, `bad_guests` hai.
2. Line sakht hai. Pehle wale ko seat tab milti hai jab poori party ke liye kaafi hon. Tab tak peeche koi nahi badhta, aur jo naya aaye wo bhi rukta hai, chahe seat khaali ho.
3. Line me khada student bhi cancel kar sakta hai. Jo cancel karke phir book kare wo sabse peeche khada hota hai.
4. `booked` aur `waiting` usi order me hain jisme log aaye.
5. `cutoff` ke pal se na kuch book hota hai, na cancel, na aage badhta hai. Ye UTC me ek text hai, jaise `"2026-11-02T06:30:00Z"`.
6. Cook ko unki plate milti hain jo booked hain, unki nahi jo ruke hain. Guest wahi khaate hain jo unka student khaata hai.
7. Ye sab tab bhi sahi rahe jab bahut si request ek hi pal me aayein, aur restart ke baad bhi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{now}}` | Samay, milliseconds me. Checks ise aage badhate hain |
| `{{diet}}` | Student kya khaata hai, ya ajnabi ke liye `{{none}}`. Thoda samay leta hai |
| `{{run}}`, `{{all}}` | Likhne wala ek statement, jo batata hai kitni row badli. Ek query |
| `{{whole}}` | Uske andar ka sab likha jaata hai, ya kuch nahi |
