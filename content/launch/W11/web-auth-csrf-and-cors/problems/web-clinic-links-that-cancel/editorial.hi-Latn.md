## Idea

**GET sirf dikhata hai; POST badalta hai.** Sab log isi niyam par bharosa karte hain. Mail program link ko jaanchne ke liye khol leta hai, browser click se pehle page la sakta hai, aur koi bhi doosri site hamara address link ya picture me daal sakti hai. Agar GET cancel karta hai, to ye sab cancel kar denge.

Jab koi doosri site patient ke browser se aisi request bhijwa de jo patient chahta hi nahi tha, use **cross-site request forgery** (CSRF) kehte hain.

## Ek-ek kadam

**1. Har address ko do me baanto.** GET purane address ko zinda rakhta hai aur sirf poochta hai. Kaam POST karta hai:

```js
routes.get("/logout", (req, res) => res.send(askPage("Log out?", "/logout", "Yes, log out")));
```

Express `HEAD` ko bhi GET wale route par bhejta hai, isliye wo bhi safe hai.

**2. Owner ki jaanch dono me rakho.** `ownVisit` dono routes se pehle hai, isliye kisi aur patient ka appointment dekhne par bhi `404` hai aur cancel karne par bhi.

**3. POST ka jawab `303` se do.** Ye browser se kehta hai ki agla page GET se lao. Us page ko reload karne par form dobara nahi jaata.

**4. Batao ki cookie kab saath jaaye.**

| | Doosri site ka link | Doosri site ka form (POST) ya picture |
|---|---|---|
| `Lax` | jaati hai | nahi jaati |
| `Strict` | nahi jaati | nahi jaati |

Patient apne webmail ke link se aate hain, jo ek doosri site hai, isliye `Strict` unhe login page dikhata, jabki wo logged in hain. Reception kabhi link se nahi aata, isliye wahan strict ka koi nuksaan nahi. `HttpOnly` page ke scripts ko cookie padhne nahi deta.

## Sirf SameSite kaafi kyun nahi tha

Link khulne par `Lax` cookie phir bhi bhejta hai. Purane GET routes ke saath, kahin aur ke link par ek click se appointment cancel ho jaata. Ulta bhi sach hai: agar cookie har form ke saath jaati hai to akela POST bhi nahi bachata. Dono chahiye. Isi chapter me aage hum ye bhi poochenge ki request aayi kahan se.

## Aam galtiyan

- **Cancel theek karna aur logout bhool jaana.**
- **`routes.all` me "GET ho to poocho, warna cancel".** `HEAD` us "warna" me gir jaata hai.
- **`sameSite` na likhna.** Na likha ho to uska matlab har browser me ek nahi hai.
- **Sirf cookie saaf karna.** Session server par khatam hona chahiye.

Asli site par, https ke saath, `secure: true` bhi jodo.

## Poora solution

[[code-tabs]]
