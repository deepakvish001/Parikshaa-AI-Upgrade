## Idea

Jawab usi kram me nahi aate jisme tumne poochha tha. Isliye har sawaal ko, jawab aane par, pata hona chahiye ki wo ab bhi **sabse naya** hai ya nahi. Har press ko ek number do, jaise counter par token. Jawab page par tabhi likh sakta hai jab uske baad koi token na diya gaya ho.

## Kadam-kadam

**1. Token do.** Page ke liye ek ginti, har call ke liye ek constant:

```js
const mine = ++latest;
```

`latest` har press par aage badhta hai. `mine` is call ka apna hai aur kabhi nahi badalta.

**2. Intezaar turant dikhao.** Sab buttons par `aria-pressed` set karo, Try again chhupao, seats khaali karo. Dabaye gaye button ko disable mat karo: disabled button focus nahi rakh sakta.

**3. Jo pehle aaye uska intezaar karo.**

```js
const seats = await Promise.race([askSeats(bus), noAnswer(10000)]);
```

`noAnswer(10000)` ek promise hai jo 10 seconds baad `null` par resolve hota hai. `Promise.race` pehla result leta hai aur doosre ko chhod deta hai. Isliye 14 seconds baad aaya jawab bina kisi extra code ke chhoot jaata hai.

**4. Token dekho, phir likho.**

```js
if (mine !== latest) return;
```

Ye ek line `await` ke baad aur **kuch bhi** likhne se pehle aati hai. Ye purane jawab aur purane "No answer" message dono ko rokti hai, kyunki dono usi `await` se nikalte hain.

**5. Try again aur focus.** Jis button par focus hai use chhupao to keyboard wala user kahin ka nahi rehta. Pehle focus chuni hui bus par le jao, phir poochho.

## Pune, Pune ko chala kar dekho

Pehle press ko token 1 milta hai aur 6 seconds lagte hain. Doosre ko token 2 milta hai aur 0.3 seconds me 3 seats aati hain, kyunki ek bik gayi. Jab 4 wali purani list aati hai, 1 aur 2 barabar nahi, isliye wo chhod di jaati hai.

## Aam galtiyan

- **Naam milana.** `chosen === bus` Pune aur Bhopal ke liye sahi lagta hai. Par Pune, Bhopal, Pune me pehla Pune jawab bhi test paas kar leta hai aur biki hui seat wapas le aata hai.
- **Timer jisse koi nahi poochhta.** Message wale `setTimeout` ko bhi token ka test chahiye, warna Nagpur ke 10 seconds Surat ke upar likh dete hain.
- **`await` se pehle test karna.** Us pal har sawaal sabse naya hota hai. Test ka matlab intezaar ke baad hi hai.
- **Dheeme office par bharosa.** Sabse naya na hona aur bahut der se aana do alag cases hain. Dono ka ant chup rehna hai.

## Poora solution

[[code-tabs]]

Asli apps me aksar purani request ko `AbortController` se cancel bhi karte hain. Usse data bachta hai, par page ko sahi rakhne wali cheez token wala idea hi hai.
