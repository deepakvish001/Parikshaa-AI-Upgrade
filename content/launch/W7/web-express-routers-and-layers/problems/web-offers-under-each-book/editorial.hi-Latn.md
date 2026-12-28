## Idea

`/books/2/offers/3` jaisa address ek vaada hai: **kitaab 2 ka** offer 3. Isliye har request me do sawaal hain, aur unka kram maayne rakhta hai. Kya aisi kitaab hai? Kya *is kitaab ka* aisa offer hai? Dono ek hi baar, routes se pehle pooche ja sakte hain, phir koi route unhe bhool nahi sakta.

## Ek-ek kadam

**1. Har kitaab ke neeche.** `books.js` me lagane ki jagah me hi ek parameter hai: `books.use("/:bookId/offers", offers)`.

**2. Kitaab ka id kho jaata hai.** Router apne khaali `req.params` se shuru karta hai; parent ko jo mila wo neeche nahi aata. Andar `bookId` `undefined` hota hai, aur har kitaab "nahi mili" ho jaati hai. Ek option use saath laata hai:

```js
export const offers = Router({ mergeParams: true });
```

**3. Pehle kitaab.** Sabse upar ek `offers.use` kitaab dhoondhta hai, 404 deta hai, ya use `req.book` me rakhta hai. Chaaron routes uske peeche hain, isliye jo kitaab hai hi nahi us par `POST` bhi kuch save nahi karta.

**4. Phir offer.** `offers.param("offerId", …)` har us route ke liye chalta hai jiske address me offer hai. Wo do baatein dekhta hai: offer hai ya nahi, aur uska `bookId` isi kitaab ka id hai ya nahi. Dono ka jawab ek hi hai, isliye kisi ko pata nahi chalta ki offer 3 kahin aur maujood hai.

**5. Naya offer.** `bookId` us kitaab se aata hai jo mili, isliye wo number hai aur sahi hai. Yahan `req.baseUrl` `/books/3/offers` hai, aur `Location` ko uske peeche sirf naya id chahiye.

## Maalik har baar kyun dekhein

`DELETE /books/1/offers/3` me offer maujood hai, isliye laparwah route use delete kar deta hai, jabki wo kitaab 2 ka hai. Data ek aise address se bigad gaya jise kahin nahi le jaana chahiye tha. Kitaab ki jagah parent koi dukaan ya user ho, to yahi galti ek customer ko doosre ke orders delete karne deti hai. Asli APIs me ye sabse aam chhedon me se ek hai.

## Aam galtiyan

- **`GET` me maalik dekhna aur `DELETE` me bhool jaana.** Dono ke aage ek hi check ho to wo bhoola nahi ja sakta.
- **`addOffer({ bookId, ...req.body })`.** Jo baad me spread hota hai wo jeetta hai, isliye caller ka `bookId` aapke wale ki jagah le leta hai.
- **`req.params.bookId` ko waise hi aage dena.** Wo text hai. Offer `"3"` ke saath save hota hai, aur list, jo `3` dhoondhti hai, use kabhi nahi dikhati.
- **Anjaan kitaab ke liye khaali list.** `[]` ka matlab hai "is kitaab par abhi offer nahi hai", jo us kitaab ke liye sach nahi jo hai hi nahi.

## Poora solution

[[code-tabs]]
