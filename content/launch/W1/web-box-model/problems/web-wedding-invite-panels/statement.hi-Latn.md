Ananya ki cousin ne shaadi ka invitation chhote text ke saath banaya tha. Phir ghar walon ne asli text likhe. Ab Baraat ka text apne panel se bahar nikal jaata hai, aur phone par opening ka bhi. Phool to dikhte hi nahi. **`style.css` me heights theek karo.**

Tumhe ye chahiye:

- `height: 100px` hamesha 100 pixel hai, andar kuch bhi ho. Jo text nahi samaata wo box se bahar nikalta hai.
- `min-height: 100px` kam se kam hai: box badh sakta hai.
- `max-height: 100px` zyada se zyada hai: box chhota ho sakta hai.
- Teenon me se kuch na ho to box apne content jitna ooncha hota hai, aur khaali ho to `0`.

Har hissa kaisa ho:

- **`.panel`**: text chhota ho to `240px` ooncha, aur lamba ho to utna jitna text ko chahiye.
- **`.cover`** (opening): laptop par `260px` oonchi, aur phone par usse zyada, kyunki wahan text zyada lines leta hai.
- **`.garland`**: khaali box par bani phoolon ki maala, page par do hain. Hamesha `40px` oonchi.

Har panel ki apni height hai. Koi text katta nahi, aur kisi box ka apna scrollbar nahi hota.

**Show the full plan** se aur text aur ek aur panel aata hai, aur wahan bhi yahi sab chalta hai, 320px se upar.
