## Type jaanch nahi hai

`(await request.json()) as NewSighting` surakshit dikhta hai, aur karta kuch nahi. Program chalte waqt types hote hi nahi. Bhejne wala `"count": "6"` likh sakta hai, aur text us list me chala jaata hai jisme TypeScript ke hisaab se numbers hain.

Jo cheez bahar se aati hai uska imaandaar type `unknown` hai:

```ts
const body: unknown = await request.json().catch(() => null);
```

`unknown` ke saath TypeScript tab tak kuch nahi karne deta jab tak tum dekh na lo. Pehle: kya ye object hai, aur `null` nahi? (`typeof null` `"object"` hai, language ki ek purani galti.) Phir: kya `bird` string hai, kya `count` poora number hai? Tests ke baad compiler types khud jaanta hai, aur jo nikalta hai wo sach me `NewSighting` hai, bina `as` ke.

## Saare errors ek saath

App errors ko apne fields ke paas dikhata hai. Sirf pehla aaye to walker use theek karta hai, phir bhejta hai, aur phir mana ho jaata hai. Isliye function unhe jama karta hai, har field ke naam ke neeche.

## Wahi lo jo jaante ho

`{ bird: bird.trim(), count }` do fields wala naya object banata hai. `{ ...body }` se jo bhi bheja gaya sab store me chala jaata. Yahan koi `id` chun sakta tha; kahin aur wo price hota hai, ya `"admin": true`.

## 400, 500 nahi

Aadha text aaye to `request.json()` throw karta hai. `catch` ke bina jawab 500 hota hai, jo kehta hai "server kharab hai". Par galti bhejne wale ki hai, aur use yahi sunna chahiye.

Kaam par ye jaanch aksar `zod` jaisi library se hoti hai: shape ek baar likho, aur jaanch aur type dono usi se nikalte hain. Andar wo wahi karti hai jo tumne yahan likha hai.

## Handler page ke paas kyun nahi rehta

Page `/sightings` par hai, aur `route.ts` ko bhi wahin rakhna swabhavik lagta hai. Par ek folder **ya to** page se jawab deta hai **ya** handler se: is address ka `GET` jaan hi nahi sakta ki kaunsa chahiye, aur Next.js build karne se mana kar deta hai. Isliye handlers ki aksar apni shaakh hoti hai, `/api/…`.

[[code-tabs]]
