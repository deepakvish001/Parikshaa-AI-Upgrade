## Idea

File ek hi baar chalti hai, chahe use kitni bhi baar import karo. Isliye `stall.js` me sabse upar likha `const sales = []` **poore program ke liye ek hi list** hai. Function ke andar wo har call par nayi banti hai, aur us call me likhe routes use yaad rakhte hain. "App banane wala function" bas itna hi hai: stall jo yaad rakhta hai use function ke andar le jao, aur bahar se jo chahiye use parameters se lo.

## Ek-ek kadam

**1. State andar jaati hai.** `shelf`, `sales`, `lastId` aur Express app khud, sab `makeStall` me bante hain. App bahar reh gaya to dono stall apne routes ek hi app par lagate hain, aur pehla route jeet jaata hai: Meena ke customer ko Ravi ka naam dikhta hai.

**2. List copy hoti hai, aur uski kitaabein bhi.**

```js
const shelf = books.map((book) => ({ ...book }));
```

`[...books]` nayi list deta hai, par usme **wahi objects** hote hain. Ravi ki jodi hui kitaab Ravi ke paas hi rehti hai, isliye sab theek lagta hai. Par `book.soldOn = ...` us ek kitaab par likhta hai jo dono stall ke paas hai, aur wo Meena ki table se bhi gayab ho jaati hai.

**3. Function diya jaata hai, uska result nahi.** `today` function isliye hai ki server hafton chalta hai. Use bikri ke waqt call karo. `makeStall` me sabse upar `const day = today()` hamesha wahi din rahega jis din stall khula.

**4. `console.log` ki jagah `tell`.** Stall batata hai ki kya hua; line kahan jaaye, list me, log me ya phone par, ye stall banane wala tay karta hai.

## Cheezein haath me kyun dein

Purani file apni zaroorat khud lekar aati thi: `box.json` padhti thi, ghadi se poochti thi, console par likhti thi. Aisa code sirf sahi din par, sahi file ke saath test hota hai. Ab test `today: () => "2026-03-08"` bolta hai aur jawab pehle se jaanta hai, aur ek hi process me das test apna-apna naya stall le sakte hain.

Kaam par ise dependency injection kehte hain. Iske liye koi library nahi chahiye: parameters wala function kaafi hai. Aam roop `makeApp({ db, clock, mailer })` hai, jo `server.js` me ek baar asli parts ke saath call hota hai aur har test me chhote nakli parts ke saath.

## Aam galtiyan

- **Ek chhoti cheez file me sabse upar chhoot jaana**, counter ya list. Har stall akela sahi lagta hai; galti sirf dono ke saath dikhti hai.
- **Sirf ek level copy karna.** `[...list]` aur `{ ...object }` bahar ki cheez copy karte hain aur andar ka sab saajha rehta hai.
- **Jo diya gaya use badal dena.** Dene wale ko iski umeed nahi thi, aur wo galti apne code me dhoondhega.

## Poora solution

[[code-tabs]]
