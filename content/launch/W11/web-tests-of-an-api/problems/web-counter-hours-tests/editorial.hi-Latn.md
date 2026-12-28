## Har line chali, phir bhi kuch nahi

Diye hue tests ko `node --test --experimental-test-coverage counter-test.js` se chalao: `counter.js` ki 100 per cent lines. Ab `hour < 18` ko `hour <= 18` kar do, aur wo ab bhi green hain. **Covered** ka matlab hai ki line chali. Ye nahi ki kisi ne dekha ki nikla kya. Suite ke liye behtar sawaal: main kaunsa bug daal sakta hoon ki koi test red na ho?

## Test kabhi-kabhi hi red kyun hota hai

Code wahi hai, to farak bahar se aata hai. Diye hue tests me aisi chaar cheezein hain:

| Test kya leta hai | To wo kab red hota hai |
|---|---|
| machine ka waqt | raat ko, Sunday ko |
| 50 ms ka fixed intezaar | jab machine dheemi ho |
| board ka order | jab doosra sahi version alag sort kare |
| pichhle test ka token | jab wo test badla ya hataya jaaye |

Aisa test nuksaan karta hai. Teesre jhoothe alarm ke baad red ko koi padhta hi nahi.

## Waqt test set karta hai

```js
t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-10T18:00:00+05:30") });
```

Ab tum un palon ke baare me pooch sakte ho jo maayne rakhte hain: 09:59:59 aur 10:00:00, 17:59:59 aur 18:00:00, ek Saturday aur ek Sunday. Har baar `+05:30` likho. Uske bina text machine ke zone ka waqt hota hai, aur New York me wo koi aur pal hai.

`tick` se band counter ek hi test ke andar khul jaata hai. Isi tarah dikhta hai ki mana karne par number kharch nahi hota.

## Cheez ka intezaar karo, waqt ka nahi

```js
async function eventually(check) {
  const limit = performance.now() + 1200;
  while (true) {
    try {
      return await check();
    } catch (error) {
      if (performance.now() > limit) throw error;
      await wait(10);
    }
  }
}
```

Tez machine par ye pal bhar me ho jaata hai, aur dheemi ko uska waqt milta hai. Limit isliye hai ki board kabhi sahi na ho to test red ho jaaye. Isme `performance.now()` hai, kyunki jab ghadi test ke haath me ho tab `Date.now()` ruka rehta hai.

## Aam galtiyan

- **Aur lamba sleep.** Har run dheema hota hai, aur agli aur dheemi machine par phir red.
- **Sahi jawab aaj ke waqt se nikaalna.** Tab test code ka hi rule dohrata hai, uske bug ke saath.
- **Red test ko green hone tak dobara chalana.** Wajah wahin rehti hai.

## Poora solution

[[code-tabs]]
