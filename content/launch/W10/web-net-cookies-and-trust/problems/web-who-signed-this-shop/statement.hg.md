Dukaan apni deewar par licence lagati hai. Us par ek office ka sign hai. Shayad aap us office ko nahi jaante, par uske paas apna ek kaagaz hai jis par usse upar ke office ka sign hai, aur aise hi aage, jab tak koi aisa office na aaye jis par aapko pehle se bharosa hai. Jab aap `https` page kholte ho, browser server ko aise hi check karta hai. In kaagazon ko **certificates** kehte hain.

Aapko milta hai: jis host par jaana hai uska naam, aaj ka day number `now`, dukaan ka licence, office papers ka ek dher aur un offices ke naam jin par aapko bharosa hai.

- **Licence** par pehla aur aakhri din hai, sign karne wale office ka naam, aur host ke naamon ki ek list.
- **Office paper** par office ka apna naam hai, sign karne wale office ka naam, pehla aur aakhri din, "kya ye office doosron ko sign kar sakta hai?" ke liye `yes` ya `no`, aur ek **limit**: ek number, ya `-` matlab koi limit nahi.

Dher kisi kram mein nahi hai. Ek office ke kai papers ho sakte hain, alag offices ke sign ke ya alag dinon ke. Ek hi naam wale do papers ek hi office ke hain. (Asli browser har sign ko maths se bhi check karta hai. Yahan aap maan sakte ho ki sign kisne kiya.)

**Dates.** Paper aaj valid hai agar `now` uske pehle se aakhri din tak hai, dono din shaamil.

**Naam.** Licence ka naam host par fit hota hai agar dono barabar hain, capital-small ka farq kiye bina. Naam `*.` se shuru ho to star host ke theek **ek** part ki jagah hai, uske pehle dot tak: `*.bazaar.example` `chai.bazaar.example` par fit hota hai, par na `bazaar.example` par na `a.chai.bazaar.example` par. Star kahin aur ho to usme aisi taakat nahi hai.

**Chain.** Chain licence se shuru hoti hai. Uska signer trusted office hai to chain poori hai. Nahi to dher se us signer ka ek paper aage lagao, dekho is paper par kiska sign hai, aur aise hi aage badho. Chain ke har office paper ko

- aaj valid hona chahiye,
- `yes` kehna chahiye, aur
- apni limit rakhni chahiye: **uske aur licence ke beech** ke office papers zyada se zyada limit jitne hain. Licence aur wo paper khud nahi gine jaate. Isliye limit `0` wala paper sirf licence ke theek baad aa sakta hai.

Trusted office ko paper nahi chahiye: uska naam hi kaafi hai. Chain ki lambai licence aur uske office papers ki ginti hai.

**`checkShop(host, now, licence, papers, trusted)` likho.** In texts mein se pehla return karo jo sach hai:

1. `wrong name`: licence ka koi naam host par fit nahi hota.
2. `wrong date`: licence aaj valid nahi hai.
3. `no trusted chain`: koi poori chain nahi hai.
4. Nahi to `ok L`, jahan `L` **sabse chhoti** poori chain ki lambai hai.

`licence` `{from, to, signer, names}` hai, `papers` `{name, signer, from, to, maySign, limit}` ka array, jisme `maySign` `true` ya `false` hai aur `limit` ek number ya `null`, aur `trusted` naamon ka `Set` hai. Function ke aas paas ka program cases padhta hai aur results print karta hai.
