Nadipur Today par teen jagah ko jaanna hai ki kaun signed in hai: masthead, side box aur page. Abhi teeno "Not signed in" kehte hain. Session store slow hai aur har visit ginta hai: har read log me ek line likhta hai, `session store: read`.

**`lib/person.ts` me `currentPerson()` likho.** Teeno jagah ise pehle se call karti hain.

- Cookie `session` me ek session ki id hoti hai. `lib/sessions.ts` ka `readSession` session deta hai, aur `lib/users.ts` ka `findUser` uska person.
- `currentPerson()` yahi person deta hai. Jab cookie na ho, jab store id ko na jaanta ho, ya jab session khatam ho gaya ho, tab wo `null` deta hai.
- **Page ki ek request store ko ek hi baar padhti hai**, chahe kitni bhi jagah poochein. Ye `/` ke liye bhi hai aur `/saved` ke liye bhi. Agli request use phir se padhti hai.
- Do log kabhi ek doosre ka naam nahi dekhte, tab bhi nahi jab dono ek hi pal me poochein.
- Session khatam hote hi agli request par "Not signed in" dikhta hai.

Try karne ke liye `/as/meera` ya `/as/irfan` kholo: tum signed in ho jaate ho aur front page par aate ho. `/as/nobody` tumhe sign out karta hai.

**Example:** `/as/meera` kholo. Masthead `Meera Joshi` dikhata hai, page `Good morning, Meera Joshi`, aur side box `Ward: Ghat` aur `Saved stories: 2`. Is page ke liye log me `session store: read` ki ek line hai, teen nahi.
