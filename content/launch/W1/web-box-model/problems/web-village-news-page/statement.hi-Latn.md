Neemgaon ke bachche ek news page likhte hain. Laptop par lines bahut lambi hain, aur phone par badi picture page ko sideways dhakelti hai. **`style.css` me teen cheezon ka size set karo.** HTML aur roop pakka hai.

Tumhe ye chahiye:

- `width: 300px` hamesha 300 pixel hai, har screen par.
- `max-width: 300px` ek had hai: box patla ho sakta hai, usse chauda kabhi nahi. `100%` ka matlab hai parent ki width.
- Side margin ki value `auto` ho to wo apni taraf ki saari khaali jagah le leta hai. Dono taraf `auto` ho to jagah barabar bant jaati hai.

Har hissa kaisa ho:

- **`.story`**: jagah ho to `680px` chaudi, aur page ke beech me. Patli screen par jitni width hai, utni bhar deti hai. Page ki `16px` side padding rehti hai.
- **`.photo`**: apne column se chaudi kabhi nahi. Badi picture chhoti hoti hai par aakaar wahi rehta hai; HTML use height deta hai, isliye `height: auto` bhi likho. Chhoti wali `200px` hi rehti hai. Column se patli picture uske beech me khadi hoti hai.
- **`.sign`**: hamesha `220px` chauda, aur uska right kinara wahan jahan story ka text khatam hota hai.

**Show one more story** se teesri story khulti hai, aur wahan bhi yahi sab chalta hai. 320px se upar kahin sideways scroll nahi hota.
