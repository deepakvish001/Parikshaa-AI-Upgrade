## Idea

Har site par log aise address khol dete hain jo hain hi nahi: typing ki galti, purana link, galat parcha. Next.js folders me dekhta hai, use koi sahi `page.tsx` nahi milti, aur wo apna chhota sa message dikha deta hai. `app/not-found.tsx` se uski jagah tumhara page aata hai.

Aisa achha page teen kaam karta hai. Wo batata hai ki hua kya, aage ka raasta deta hai, aur machines se sach bolta hai: status 404 hi rehta hai.

## Kadam dar kadam

**1. File.** Naam aur jagah theek `app/not-found.tsx` honi chahiye. Ye default export wala ek component hai. Ise koi props nahi milte, aur root layout iske chaaron taraf rehta hai, isliye menu bina mehnat ke aa jaata hai.

**2. Picture.** `public` ki har file site ki root se jaisi hai waisi hi di jaati hai. Isliye `public` hata do aur slash se shuru karo:

```tsx
<img src="/empty-loom.svg" alt="An empty loom" />
```

**3. Wapas ka raasta.** `<Link href="/">` visitor ko home le jaata hai. Ek ajeeb baat: galat address se nikalte waqt version 16 `<Link>` ke saath bhi site naye sire se load karta hai. Ye tumhari galti nahi hai. Home page ke baad links waise hi chalte hain jaise tum jaante ho.

Kaam par kai sites yahan search field ya apne sabse zyada dekhe jaane wale pages bhi rakhti hain.

## Aam galtiyan

- **`src="/public/empty-loom.svg"`.** Project me file ka path aur browser me address do alag cheezein hain. Is address par koi file nahi hai.
- **`src="empty-loom.svg"`.** `/stall-99` par ye sanyog se chal jaata hai. `/halls/silk/stall/99` par browser `/halls/silk/stall/empty-loom.svg` maangta hai aur kuch nahi milta. Jo page kisi bhi address par dikh sakta hai, usme address `/` se shuru hone chahiye.
- **`app/not-found/page.tsx`.** Ye `/not-found` address ka ek aam page hai. Wahan koi nahi jaata, aur bhatke hue log ab bhi Next.js ka message dekhte hain.
- **Har address pakadne wala page, `app/[...any]/page.tsx`.** Screen par sab sahi lagta hai, par ye asli page hai, isliye server 200 deta hai, yaani "sab theek hai". Phir search engines hazaaron aise address list kar lete hain jo hain hi nahi.

[[code-tabs]]
