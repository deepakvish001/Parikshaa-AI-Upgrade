## Idea

Cache aam taur par **jawab** rakhta hai. Yahan **promise** rakhna aasaan padta hai. Promise pehle pal se maujood hai, depot ke kuch bolne se bhi pehle, isliye doosra insaan use paata hai aur usi call ka intezaar karta hai. Stop se `{ answer, keptAt }` tak ek hi `Map` phir dono ko rakhta hai: jo raaste me hai aur jo aa chuka hai.

## Ek-ek kadam

**1. Kisi bhi `await` se pehle promise rakho.** `Map` me dekhne aur usme likhne ke beech koi intezaar nahi hona chahiye. Phir sau requests bhi beech me nahi ghus sakti.

```js
const entry = { answer: askDepot(stop), keptAt: null };
kept.set(stop, entry);
```

**2. Umar tab shuru hoti hai jab jawab aata hai.** Tab tak `keptAt` `null` hai, aur entry har poochhne wale ke liye sahi hai. Uske baad wo tab tak sahi hai jab tak `now() - keptAt < 20_000`. Padhne se wo jawaan nahi hoti.

**3. Failure bahar jaata hai.** Promise reject ho to entry hata do. Par tabhi jab wo **ab bhi hamari** ho: is beech usi stop ke naam par nayi entry aa chuki ho sakti hai.

```js
if (kept.get(stop) === entry) kept.delete(stop);
```

**4. Deri.** `forgetBus` har us stop ki entry hataata hai jahan se bus jaati hai. Ab mushkil case dekho: depot apni table padhta hai, deri ki khabar aati hai, phir purana jawab pahunchta hai. Hamare version me kuch bigad nahi sakta. Entry hat chuki hai, aur koi use wapas nahi rakhta: der se aaya jawab bas ek aise object ko bharta hai jise `Map` ab jaanta hi nahi. Jo intezaar me the unhe wo milta hai, agla insaan nayi call shuru karta hai.

## Aam galtiyan

- **Jawab aane par use rakhna**, `await` ke baad `kept.set(stop, …)` se. Deri ne jo jawab hataya tha wahi laut aata hai, aur 20 seconds tak wahan rehta hai. Aisa kam hota hai, isliye koi ise dohra nahi paata, aur isi wajah se ye mehnga padta hai.
- **Saajhi call nahi.** Cache chalta hai, par jis pal wo khaali hota hai, sab ek saath depot par jaate hain. Wo usi pal ke liye to bana tha.
- **Reject hua promise rakh lena.** Ek chhoti si gadbad 20 seconds ka `502` ban jaati hai.
- **Har deri par `kept.clear()`.** Jawab sahi hain, par rush hour me koi na koi bus hamesha late hoti hai, aur cache hamesha khaali.

Kai servers hon to har ek ka apna `Map` hota hai, aur deri ki khabar sab tak pahunchni chahiye. Tab log aksar Redis ko saajhe cache ki tarah lagaate hain. Chaar sawaal wahi rehte hain: kitna purana, kaun poochh raha hai, fail ho to kya, aur kisne use purana kiya.

## Poora solution

[[code-tabs]]
