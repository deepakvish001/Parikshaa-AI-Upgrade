**`counter-test.js` dobara likho taaki wo har machine par green ho aur bugs pakde.** `counter.js`, token wala counter, sahi hai. Uske tests har line chalate hain, phir bhi raat, Sunday aur dheemi machine par red hote hain, aur zyadatar bugs par green rehte hain.

`createApp()` naya counter deta hai, ek Express app jise tumhara test start karta hai.

| Request | Jawab |
|---|---|
| `GET /counter` | 200: Monday se Saturday, **India ke** 10:00 se 18:00 tak `{"open": true}`. 18:00 par band, aur poora Sunday band |
| `POST /tokens`, `{"name": "Lata"}` ke saath | Khula: 201 aur `token`, jo pehle visitor ke liye 1 hai, phir 2, 3, aage bhi. Band: 409, aur koi number kharch nahi hota |
| `GET /board` | 200: jise bhi token mila uske `token` aur `name` ki list |

- Naya token board par thodi der baad aata hai, **1 second ke andar**.
- App waqt `Date.now()` se padhta hai.

**`machine.js` wo machine hai jis par tests chalte hain: uska time zone, uski ghadi aur board ki speed.** Checks uski jagah doosri machines rakhte hain.

Tumhare tests har machine aur har sahi `counter.js` par green hone chahiye, aur ek bug wali har copy par red.

**Waada nahi:** board ka order, aur fields, error ke shabd. Sirf `express` installed hai. Example: ek visitor ko 09:59 par mana hua aur doosre ko 10:00 par token mila: doosre ka token 1 hai.
