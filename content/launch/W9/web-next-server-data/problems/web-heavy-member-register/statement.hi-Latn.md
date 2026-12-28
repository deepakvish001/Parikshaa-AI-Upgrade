Club apne members ko ek bahut bhaari kitaab me rakhta hai. `openRegister(id)` ki har call par kisi ko use laane, kholne aur wapas rakhne jaana padta hai.

Ek member ke page ko, jaise `/members/m-31`, wahi member chaar jagah chahiye: browser ke tab ka title, heading, list, aur aakhri line. Har ek `getMember(id)` bulata hai, aur har call kitaab kholti hai. Yaani ek visit ek hi naam ke liye use chaar baar kholti hai.

**Sirf `lib/members.ts` badlo.** Pages aur components waise hi rehte hain, aur har ek khud hi poochta rehta hai.

- Ek visit me kitaab **har alag member ke liye ek baar** khulti hai jo page ko chahiye. `/members/m-31` ko ek member chahiye, `/members/m-07` ko do: Devika Thapa aur unka saathi.
- Jo number kitaab me nahi hai wo bhi ginta hai: `/members/m-99` use ek baar kholta hai.
- **Agli visit phir se dekhti hai.** Office din me naam theek karta hai, aur agli visit par naya naam dikhna chahiye.
- Ek hi pal me do visitors matlab do visits.

`GET /desk` batata hai ki kitaab kitni baar khuli, `{"opened": 1}`. `POST /desk` `{}` ke saath ginti 0 se shuru karta hai. `{"id": "m-12", "name": "Farhan Ahmed Lone"}` ke saath wo ek naam bhi theek karta hai.
