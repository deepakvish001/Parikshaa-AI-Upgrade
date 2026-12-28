## Idea

Search khaali haath bhi laut sakti hai. `find` ye baat apne type me kehta hai: wo `Booking | undefined` deta hai, yaani booking ya kuch nahi. Pehle "kuch nahi" ko nipatao aur function se nikal jaao. Us line ke baad booking hamesha hai, aur baaki code aise padha jaata hai jaise dikkat thi hi nahi.

## Kadam dar kadam

**1. Error padho.** `'booking' is possibly 'undefined'` asli logon ki baat hai: har wo insaan jo aisa card type kare jo list me nahi. Unke liye `booking.name` error phenkta hai, aur page pichhla jawab hi dikhata rehta hai.

**2. Text saaf karo.** `typed.trim()` dono sire ke spaces hata deta hai. Agar kuch nahi bacha, to dhoondhne ko koi card nahi, isliye turant jawab do.

**3. Kuch na mile to jaldi nikal jaao.**

```ts
const booking = bookings.find((one) => one.card === card);
if (!booking) return `No seat booked on card ${card}`;
```

`if` se pehle type `Booking | undefined` hai. Uske baad type `Booking` hai: doosra case ghar ja chuka. Ab kisi field ko question mark nahi chahiye.

**4. Booking ko jaancho, uske kisi field ko nahi.** `if` me object hamesha true hota hai, andar kuch bhi ho. Isliye `!booking` sirf tab true hai jab kuch nahi mila.

## Aam galtiyan

- **`if (!booking?.seat)`.** Ye ek saans me do baatein poochhta hai. Seat `0` bhi false hai, to Sunita, jiske paas seat hai, sunti hai ki uske paas nahi hai.
- **Text me `booking?.name`.** Koi error nahi bachta, aur page kehta hai `undefined: floor undefined, seat undefined`. Question mark crash se bachata hai; kya kehna hai, ye tay nahi karta.
- **Type kiya text jaisa ka taisa milana.** Phone ke keyboard se ek space aaya, aur card nahi mila.
- **`find(…)!`.** `!` daava karta hai ki booking hamesha hai. Baad me jo bhi `if` hatayega, use koi chetavni nahi milegi.

## Poora solution

[[code-tabs]]
