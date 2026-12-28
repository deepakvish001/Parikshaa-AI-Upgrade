## Humne kya dekha

Teen shikayatein, to teen requests. Jawab paise me padhte hain, page ke bina:

```
GET /api/bookings/108/bill
  total 10000000, slips 3333333, 3333333, 3333333
  lines[0] {"name":"Paneer Tikka","plates":300,"rate":12000,"paise":3600000}
POST /api/bookings/109/extras {"name":"Diesel","rupees":"1050.10"}
  extras[1] {"name":"Diesel","paise":105009}
GET /api/bookings/108/kitchen
  [0] {"name":"Paneer Angara","plates":300}
```

Server hi galat hai, page bas dikhata hai. Aur bill 108 ka total sahi hai: kuch baantne me khota hai, jodne me nahi.

## Agla sawaal

**Paisa kahan jaata hai?** Do chhed hain. `lib/bill.js` ka `slipsOf` baant-ta hai aur neeche round karta hai: teen baar 3333333 hota hai 9999999. Bacha hua phenk diya jaata hai. Aur `lib/money.js` ka `toPaise`:

```
1050.10 * 100              105009.99999999999
Math.trunc(1050.10 * 100)  105009
```

1050.10 binary number me exact nahi likha ja sakta, aur `Math.trunc` us zara se gap ko poora paisa bana deta hai. 5000 exact likha jaata hai, isliye band sahi tha.

**Purana naam aur kaun jaanta hai?** Booking naam aur rate ki copy rakhti hai. Kitchen sheet naam menu me dekhti hai, bill copy leta hai. Hum har wo jagah dhoondhte hain jo copy wala `name` padhti hai, aur teesri jagah milti hai: search. "angara" se Khan wedding nahi milti.

## Theek kaise kiya

`Math.trunc` ki jagah `Math.round`: do decimal wala text hamesha sahi poore number ke bilkul paas hota hai. Slips ke liye jo bachta hai use baant dete hain:

```js
const paise = Math.floor(total / families.length);
const left = total % families.length;
return families.map((family, place) => ({ family, paise: place < left ? paise + 1 : paise }));
```

Naam ke liye bill aur search wahi karte hain jo kitchen sheet karti hai:

```js
name: names.get(dish) ?? name,
```

Rate ab bhi copy hi hai. Is problem ki asli baat yahi hai: do fields ek hi din copy hue the. Ek samjhauta hai aur wahi rahega, doosra bas label hai aur menu ke saath chalega.

## Jo repair sirf sahi lagte hain

- **Poori dish menu se padhna.** Naam sahi hai, par paneer aaj ₹140 ka hai. Bill ₹1,00,000.00 se ₹1,09,450.00 ho jaata hai.
- **Saara bacha hua pehli slip par.** Teen families ke liye theek. Saat families hon aur 5 paise bachein, to pehli baaki sab se 5 zyada deti hai.
- **Dish ka naam badalte waqt saari copies badalna.** Aaj se aage theek. Dish ka naam October me badla tha, aur wo copy ab bhi purani hai.
- **Sirf bill theek karna.** Report bill ki baat karti hai, rule har jagah ki.

## Agli baar jaldi kaise dikhe

Paison ke liye likho ki kya hamesha sach hona chahiye, aur use 1 se 10 families ke liye test karo: slips ka jod total hai. Rupees padhne ka test 19.99, 4.35 aur 1050.10 jaise tedhe amounts se karo, 5000 se nahi. Aur har copy kiye field ke paas likho ki wo copy kyun hai: "us din tay hua" ya "sirf speed ke liye". Jis field ka jawab na ho, use copy nahi karna chahiye.

[[code-tabs]]
