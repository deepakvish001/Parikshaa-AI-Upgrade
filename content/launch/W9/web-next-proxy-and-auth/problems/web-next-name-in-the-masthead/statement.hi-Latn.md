**`lib/person.ts` me `currentPerson()` likho, jo signed-in person deta hai.** Masthead, side box aur page ise pehle se call karte hain; abhi teeno "Not signed in" kehte hain. Session store slow hai: har read log me ek line `session store: read` likhta hai.

- Cookie `session` me session ki id hoti hai. `lib/sessions.ts` ka `readSession` session deta hai, aur `lib/users.ts` ka `findUser` uska person.
- Cookie na ho, store id na jaane, ya session khatam ho, to `currentPerson()` `null` deta hai.
- **Page ki ek request store ko ek hi baar padhti hai**, chahe kitni bhi jagah poochein, `/` aur `/saved` dono par. Agli request phir padhti hai.
- Do log kabhi ek doosre ka naam nahi dekhte, ek hi pal me poochein tab bhi.
- Session khatam hote hi agli request par "Not signed in".

Try karne ke liye `/as/meera` ya `/as/irfan` kholo: sign in ho kar front page par aate ho. `/as/nobody` sign out karta hai.

**Example:** `/as/meera` kholo. Masthead `Meera Joshi`, page `Good morning, Meera Joshi`, aur side box `Ward: Ghat` aur `Saved stories: 2` dikhata hai. Is page ke liye log me `session store: read` ki ek line hai, teen nahi.
