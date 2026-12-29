**`chooseForm(accept, forms)` likho, jo request ke `Accept` header se chune ki server kaunsa media type bheje.** `text/html` jaisa **media type** matlab ek type, ek `/`, ek subtype.

Header **ranges** ki list hai, jo commas se alag hote hain. Range hai

- `type/subtype`, jo sirf isi media type se match hota hai,
- `type/*`, jo is type wale har media type se match hota hai, ya
- `*/*`, jo sabse match hota hai.

Range ke baad `;q=` aur `0` se `1` tak ka weight ho sakta hai, point ke baad zyada se zyada 3 digits. Na ho to weight `1` hai. Har comma aur har `;` ke pehle ya baad ek space ho sakta hai. Har jagah letters bina case ke compare hote hain, isliye `TEXT/HTML;Q=0.5` bhi theek range hai.

Server ke har roop ke liye:

1. Jo ranges us se match hote hain, unmein se sirf **sabse sateek** wala ginta hai: `type/subtype`, phir `type/*`, phir `*/*`. Header mein jagah se farq nahi padta, na weight ke size se.
2. Us range ka weight hi roop ka weight hai. Weight `0` ho, ya koi range match na kare, to roop **acceptable nahi** hai.

Server sabse bade weight wala acceptable roop bhejta hai. Kai barabar hon to wo leta hai jo **uski apni** list mein pehle aata hai. Koi roop acceptable na ho to yahan jawab `406` hai. Header khaali ho to sab chalega aur server apna pehla roop bhejta hai.

Asli media types ke saath `;charset=utf-8` jaisi details bhi ho sakti hain, aur asli server `406` ki jagah koi roop bhej bhi sakta hai. Yahan dono nahi hote.

`accept` header ki value hai, `forms` server ke media types ki list, uske kram me. Chuna hua media type bilkul waisa return karo jaisa `forms` me likha hai, ya string `"406"`.
