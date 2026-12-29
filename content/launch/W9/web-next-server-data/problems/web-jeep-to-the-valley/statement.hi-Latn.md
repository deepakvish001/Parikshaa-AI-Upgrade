**`app/treks/[slug]/page.tsx` badlo taaki trek ke page ke data ke liye chaar nahi, sirf do chakkar lagein.** Ek jeep page ke sawaal ghaati le jaati hai aur jawab laati hai. Ek saath pooche sawaal **ek** hi chakkar me jaate hain; baad me poocha sawaal ek aur chakkar leta hai.

Chaaro sawaal `lib/valley.ts` me hain, jo taiyaar hai: `trekCalled(slug)`, `leaderOf(leaderId)`, `weatherIn(village)` aur `busTo(village)`.

- Page jo dikhata hai wo waisa hi rehta hai: `/treks/chandni-pass` ke liye heading `Chandni Pass`, line `3 days, from Sarola`, aur teen `<li>`: `Leader: Kamla Negi`, `Weather: light snow`, `Bus: 6:15 in the morning`.
- Har gaon me weather post nahi hai. Tab `weatherIn` fail hota hai, aur aaj uske saath poora page fail ho jaata hai. Uski jagah `Weather: not known` dikhao, aur baaki sab roz jaisa.
- Jis trek ko koi nahi jaanta, jaise `/treks/neel-valley`, uska jawab ab bhi 404 hai, **ek** hi chakkar ke baad.

`GET /desk` batata hai ki jeep kitni baar gayi: `{"trips": 2}`. `POST /desk` ginti phir 0 se shuru karta hai.
