**`app/treks/loading.tsx` likho, yaani trek list load hote waqt visitor ko kya dikhe.** Page `app/treks/page.tsx` taiyaar hai; tumhare loading view ka aakaar wahi hona chahiye. Abhi **See the treks** par click karne wale ko lagta hai ki wo purane page par hi hai, aur wo phir click karta hai.

Jab page wait karta hai, wo ye dikhata hai:

- Heading `Treks`, jaise poore page par.
- Uske neeche text `Loading treks…`.
- Ek grey list: `board` class wala ek element, jisme `trek` class wale **chaar** elements hain. Har ek me `bar` class wala ek element hai. Styles taiyaar hain. Club ke har season me chaar treks hote hain.

Treks aane par kuch bhi uchhalna nahi chahiye: grey list theek asli jitni oonchi ho, 318 px, laptop aur phone par. Rows asli jaisi hon to classes ye khud karti hain.

Treks aa jaayein to grey rows aur `Loading treks…` chale jaate hain.

Dheere try karne ke liye: `POST /gate` `{"shut": true}` ke saath list ko rok leta hai, `{"shut": false}` jaane deta hai.
