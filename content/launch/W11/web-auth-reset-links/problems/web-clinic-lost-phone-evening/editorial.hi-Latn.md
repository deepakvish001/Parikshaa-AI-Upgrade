## Idea

Password **ek hi baar** poochha jaata hai, login par. Uske baad cookie ka session id hi chaabi hai, aur use password ka kuch pata nahi. Isliye jo phone pehle se login hai, uske liye sirf naya password kuch nahi badalta. Log password aksar isliye reset karte hain ki shaayad koi aur andar hai: to reset ko **har khula darwaza** band karna hai, yaani har session aur har link.

## Ek-ek kadam

**1. Sessions, us insaan ke saare.** Unhe insaan se dhoondha jaata hai, request ki cookie se nahi. Reset bhejne wale browser ka shaayad koi session hi na ho, aur phone to kahin aur hai:

```js
const theirs = (await allSessions()).filter((s) => s.personId === link.personId);
await Promise.all(theirs.map((s) => endSession(s.id)));
```

`filter` ke bina ek reset poore clinic ko logout kar deta hai. `await` ke bina `204` tab nikal jaata hai jab phone abhi andar hi hai.

**2. Pehle password, phir sessions.** Ulta karo to dono kadmon ke beech ek khaali jagah banti hai: purana password jaanne wala wahin login kar leta hai, aur wo session chalta rehta hai.

**3. Ek hi baar, ek hi pal me bhi.** `findLink`, phir `removeLink`: beech me ek ched hai. Doosri request tab dekhti hai jab pehli ne abhi kuch hataya nahi, aur dono aage badh jaati hain. Ise *race* kehte hain. Poochhna aur hatana ek hi kadam ho:

```js
const link = await takeLink(keyOf(token));
if (link === null || now() >= link.endsAt) return res.status(400)…
```

Asli database me bhi aisa kadam hota hai: MongoDB me `findOneAndDelete`, PostgreSQL me `DELETE … RETURNING`.

**4. Naya link purane ko khatam karta hai.** Naya link rakhne se pehle wo hatao jo `linksOf` is insaan ke liye abhi bhi dhoondhta hai. Phir mailbox me kabhi ek se zyada sahi chitthi nahi hoti.

## Aam galtiyan

- **`endSession(req.cookies.sid)`.** Isse desk par Farida logout hoti hai, phone nahi.
- **Password dekhne se pehle link le lena.** Chhota password ek nayi chitthi mangwa dega.
- **`forEach` me `async` function.** Uska koi intezaar nahi karta, to jawab jaldi chala jaata hai.

Jo login signed token (JWT) me hai aur server use rakhta nahi, wo aise khatam nahi ho sakta. Use chhoti umar chahiye, ya ek list jise server dekhe. Sessions ko store me rakhne ki ye ek achhi wajah hai.

## Poora solution

[[code-tabs]]
