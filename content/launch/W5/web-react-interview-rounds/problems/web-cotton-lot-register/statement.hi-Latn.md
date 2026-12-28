Is hafte yard me kapaas ke 47 lots aaye. Register unme se das dikhata hai, aur us par abhi kuch kaam nahi karta. **Use `register.tsx` aur `lot-table.tsx` me chalao.** Baaki files fixed hain. Markup, labels, ids aur classes waise hi rakho.

**Kaun se lots**

- **Village**, **Farmer** (naam ka hissa, capitals kaise bhi, kinaare ke spaces chhod kar) aur **Unsold only** saath me kaam karte hain.
- Village, Bales aur Rate ke heads sort karte hain: pehla press up (9 se pehle 6, B se pehle A), doosra down, teesra waapas register ke order par. Koi aur head phir up se shuru hota hai. Barabar lots hamesha register ke order me rehte hain, down me bhi.
- Sirf sort kiye gaye head par `aria-sort` hota hai, `ascending` ya `descending` ke saath.

**Pages**

- **Lots a page** 5, 10 ya 20 hai. Ye badle to page ka pehla lot nazar me rehta hai: 5 par `11 to 15` ban jaata hai 10 par `11 to 20`, ya 20 par `1 to 20`. Pages hamesha lot 1 se gine jaate hain.
- Naya filter ya sort pehle page par le jaata hai.
- `#range` kehta hai `11 to 20 of 47 lots`, `1 to 1 of 1 lot` ya `No lots found`.
- Kinaare par Previous ya Next par `aria-disabled="true"` hota hai, wo kuch nahi karta aur focus rakhta hai.

**Ticks**

- Tick apne lot ke saath rehta hai, pages, filters aur sorts ke paar.
- Head ka box `This page` `true` hai jab poore page par tick ho, `false` jab uske kisi lot par nahi, warna `"mixed"`. `true` par press is page ke ticks hatata hai, warna poore page par tick lagata hai. Baaki pages ke ticks rehte hain.
- `#chosen` saare tick wale lots ginta hai, dikhein ya nahi: `1 lot chosen, 12 bales`, `3 lots chosen, 124 bales`, `Nothing chosen`.
- **Clear the ticks** sab hata deta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Village Pulgaon chuno: `1 to 10 of 12 lots`. Bales do baar dabao: 41 bales wala lot 322 sabse upar hai. Us par tick lagao: `1 lot chosen, 41 bales`.
