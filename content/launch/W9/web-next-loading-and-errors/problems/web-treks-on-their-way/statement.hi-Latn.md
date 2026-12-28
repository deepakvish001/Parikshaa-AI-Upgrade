`/treks` page office se aane wali list ka wait karta hai. Jo **See the treks** par click karta hai wo kuch der purane page par hi rehta hai aur phir se click karta hai, kyunki lagta hai kuch ho hi nahi raha.

**`app/treks/loading.tsx` likho**, wo tasveer jo visitor tab dekhta hai jab treks raaste me hote hain. Page khud, `app/treks/page.tsx`, taiyaar hai. Use dekho: tumhari tasveer ka aakaar wahi hona chahiye.

Jab page wait karta hai, wo ye dikhata hai:

- Heading `Treks`, jaise poore page par hoti hai.
- Uske neeche text `Loading treks…`.
- Ek grey list: `board` class wala ek element, aur usme `trek` class wale **chaar** elements. Har ek me `bar` class wala ek element hai. Styles taiyaar hain. Club ke har season me chaar treks hote hain.

Treks aane par page par kuch bhi uchhalna nahi chahiye. Grey list theek utni oonchi ho jitni asli, 318 px, laptop par bhi aur phone par bhi. Rows asli jaisi hon to classes ye khud sambhal leti hain.

Treks aa jaayein to grey rows aur `Loading treks…` chale jaate hain.

Dheere aazmaane ke liye: `POST /gate` `{"shut": true}` ke saath list ko rok leta hai, `{"shut": false}` use jaane deta hai.
