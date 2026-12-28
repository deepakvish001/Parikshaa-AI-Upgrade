## Idea

Route `read` ko call karta hai, `read` ek timer shuru karke laut aata hai. Route bhi wahin khatam: pal bhar me kaam poora, aur abhi tak kuch bigda nahi. 20 ms baad jab timer aapke function ko call karta hai, tab route aur uske aas-paas ka sab kuch khatam ho chuka hota hai. **Ab** throw hue error ke upar Node ke siva koi nahi, aur Node process khatam kar deta hai.

Express ko error do hi tareeke se pata chalta hai: route use throw kare (ya uska promise reject ho), ya koi `next(error)` call kare. Isliye khabar ko **route me wapas lao**, aur jo bhi throw kar sakta hai use wahin hone do.

## Ek-ek kadam

**1. Ek chhota pul.** Ye callback ko promise me badalta hai, aur kuch nahi:

```js
function readText(lane) {
  return new Promise((resolve, reject) => {
    read(lane, (error, text) => (error ? reject(error) : resolve(text)));
  });
}
```

Promise ek hi baar tay hota hai. Atka hua button `done` ko dobara call kare, to doosra `resolve` ya `reject` kuch nahi karta. Isliye "sirf pehli call maani jaati hai" ke liye ek bhi line nahi likhni padti.

**2. Kaam `await` ke baad karo.** `toMs` throw kar sakta hai. Yahan usse koi nuksaan nahi:

```js
return { lane, timeMs: toMs(await readText(lane)) };
```

Hum phir se `async` function me hain, isliye throw ek reject hua promise ban jaata hai, aur Express 5 use handler tak le jaata hai: `502`.

**3. Anjaan lane.** Box se poochne se pehle `lanes` me dekho. Ye caller ki galti hai (`404`), box ki nahi (`502`: humne apne peeche kisi se poocha aur kaam ka jawab nahi mila).

**4. List.** Saari lanes ek saath padhi jaati hain. Har ek ka **apna** `try` hai, jo gadbad ko `null` bana deta hai. Phir `Promise.all` aise promises ka intezaar karta hai jo kabhi reject nahi hote, aur jawab `lanes` ke kram me deta hai.

## Aam galtiyan

- **`read(…)` ke bahar `try`.** Wo timer ke shuru hone ki raksha karta hai, baad me hone wali baat ki nahi. Callback chalne tak `try` khatam ho chuka hota hai.
- **Callback ke andar `resolve(toMs(text))`.** Promise sirf wahi pakadta hai jo uska function usi waqt throw kare. Callback baad me chalta hai, isliye ye throw ab bhi process khatam kar deta hai.
- **Error ke liye `next(error)`, par `toMs` khula chhod diya.** Jo gadbad aapko batayi gayi wo sambhal gayi, jo aapse khud hui wo nahi.
- **Callback ke andar `res.json(…)`.** Doosri call doosra jawab bhejti hai. Express `ERR_HTTP_HEADERS_SENT` throw karta hai, aur wo bhi phir se callback ke andar.
- **`Promise.all(lanes.map(timeOf))`.** Ek dheeli cable, aur poori list `502`.

Node me ye pul bana banaya milta hai: `node:util` ka `promisify`. Ye har us function par chalta hai jiska callback sabse aakhir me aata hai aur `(error, value)` leta hai.

## Poora solution

[[code-tabs]]
