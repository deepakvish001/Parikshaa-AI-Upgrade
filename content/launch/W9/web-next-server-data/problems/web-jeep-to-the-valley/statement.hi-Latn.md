Club ka office ek aisi pahaadi par hai jahan phone line nahi hai. Jab koi kisi trek ka page kholta hai, ek jeep page ke sawaal ghaati tak le jaati hai aur jawab wapas laati hai. Jo sawaal ek saath pooche jaate hain wo sab **ek** hi chakkar me jaate hain. Jo sawaal baad me poocha jaata hai use ek aur chakkar chahiye.

Trek ka page chalta hai, par uske liye jeep chaar baar jaati hai. **`app/treks/[slug]/page.tsx` badlo** taaki wo **do baar** jaaye.

Chaaro sawaal `lib/valley.ts` me hain, jo taiyaar hai: `trekCalled(slug)`, `leaderOf(leaderId)`, `weatherIn(village)` aur `busTo(village)`.

- Page jo dikhata hai wo waisa hi rehta hai: `/treks/chandni-pass` ke liye heading `Chandni Pass`, line `3 days, from Sarola`, aur teen `<li>`: `Leader: Kamla Negi`, `Weather: light snow`, `Bus: 6:15 in the morning`.
- Har gaon me weather post nahi hai. Tab `weatherIn` fail hota hai, aur aaj uske saath poora page fail ho jaata hai. Uski jagah `Weather: not known` dikhao, aur baaki sab roz jaisa.
- Jis trek ko koi nahi jaanta, jaise `/treks/neel-valley`, uska jawab ab bhi 404 hai, **ek** hi chakkar ke baad.

`GET /desk` batata hai ki jeep kitni baar gayi: `{"trips": 2}`. `POST /desk` ginti phir 0 se shuru karta hai.
