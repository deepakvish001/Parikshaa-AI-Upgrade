## Idea

Teen chhote niyam hain, aur har ek me ek jaal hai: **`url` me kya aa sakta hai**, kyunki hum anjaan logon ko wahan bhejte hain; **ginti**, jab bahut log ek saath aayein; aur **limit**, jo kisi bhi 60 seconds ki baat karti hai, ghadi ke minute ki nahi. Ginti ke do achhe tareeke hain: badlaav ek ke baad ek hon, ya links memory me rahen, jahan 1 jodne ke beech koi intezaar nahi hota. File me sirf yahi server likhta hai, isliye yahan memory sahi hai.

## Ek-ek kadam

**1. Address.** Akela `new URL()` kaafi nahi: `javascript:alert(1)` bhi valid URL hai. Padhne ke baad protocol dekho:

```js
URL.canParse(text) && ["http:", "https:"].includes(new URL(text).protocol)
```

**2. Ginti.** `link.visits += 1` ek hi baar me chal jaata hai. Beech me koi aur nahi aa sakta, jab tak andar `await` na ho. Uske baad jawab save ka intezaar karta hai, isliye jis visit ka jawab gaya wo disk par hai.

**3. Save.** Bees logon ke liye bees save nahi chahiye. Ek save chalta hai, aur us beech jo bhi kuch badalte hain wo sab agla save baant lete hain:

```js
waiting ??= running.catch(() => {}).then(() => {
  waiting = null;
  running = save([...byCode.values()]);
  return running;
});
```

**4. Limit.** Har key ki pichli requests ke time rakho aur 60 seconds se purane hata do. 5 bache hon to unme sabse purana batata hai ki jagah kab banegi, aur wahi `Retry-After` hai. Dekhna aur likhna bina `await` ke hota hai, isliye ek saath aayi 8 requests sab nahi nikal sakti. Limit `express.json()` se pehle hai: tooti body bhi ginti me aati hai.

**5. Page ka address.** `302`, `301` nahi: browser `301` ko hamesha ke liye rakh sakta hai, agli baar seedha page par chala jaayega, aur wo visit hume kabhi nahi dikhegi.

## Aam galtiyan

- **Load, 1 jodo, save**, har request me. Saare 20 log wahi purana number padhte hain.
- **Har minute nayi ginti.** Shuru me 1 request, second 50 par 4, second 60 par 5 aur: kuch hi seconds me 9 ho gayi.
- **`url.startsWith("http")`.** Tab `https://` bhi maan liya jaata hai, jiske aage kuch hai hi nahi.
- **Memory me ginna aur save baad me karna, ya kabhi nahi.** Pehla restart visits le jaata hai.

Kaam par limit aksar package `express-rate-limit` se aati hai, aur servers kai hon to uske numbers Redis me rehte hain. Purani keys bhi samay-samay par saaf karni hoti hain; hamara `Map` koi key kabhi nahi bhoolta.

## Poora solution

[[code-tabs]]
