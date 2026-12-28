## Idea

Ek address **ek se zyada routes** se match ho sakta hai. `/books/today` apne route se match hota hai, par `/books/:number` se bhi, kyunki `:number` koi bhi word le leta hai. Express behtar wala nahi dhoondhta. Wo file ke upar se routes ko ek-ek karke dekhta hai, aur jo pehla match ho jaaye wahi chalta hai. Isliye khaas address ko aam wale ke upar hona chahiye.

## Ek-ek kadam

**1. Request ke peeche chalo.** Starter ko waise padho jaise Express padhta hai. `/books` wo address nahi hai. `/books/:number` match ho jaata hai, aur number ki jagah `"today"` aata hai. `Number("today")` `NaN` hai, aisa number kisi book ka nahi, aur jawab `404` hai. Aaj ki book ka route, kuch lines neeche, poochha hi nahi jaata.

**2. Khaas wale pehle.** Route ko upar le jao. Uska code shuru se sahi tha:

```js
app.get("/books/today", (req, res) => {
  res.json(books.find((b) => b.number === todaysNumber));
});
```

**3. Naya route.** Count ki bhi wahi dikkat hai, isliye wo bhi usi jagah jaata hai, `/books/:number` ke upar:

```js
app.get("/books/count", (req, res) => {
  res.json({ count: books.length });
});
```

**4. Jo bacha.** Ab `/books/:number` tak wahi words pahunchte hain jo kisi aur ko nahi chahiye the: sahi number, galat number, aur `tomorrow`.

Order sirf un routes ke beech maayne rakhta hai jo ek hi request se match ho sakte hain. `/books` aur `/books/today` kisi bhi order me ho sakte hain, kyunki `app.get("/books")` lambe address se match nahi hota.

## Aam galtiyan

- **Naya route file ke ant me jodna.** Likhne ki aam jagah wahi hai, aur yahan wahi ek jagah hai jahan wo kabhi nahi chalta. Koi chetavni bhi nahi milti.
- **Aam route ke andar "today" poochhna.** Wahan ek `if` kaam karta hai. Par har khaas word ke saath wo route badhta jaata hai, aur phir wo nahi karta jo uska address kehta hai.
- **Aam route ka address badal dena,** jaise `/book/:number`. Takraav khatam, par logon ke save kiye hue links bhi khatam.

## Poora solution

[[code-tabs]]
