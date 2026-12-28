## Pehle maine kya dekha

Hamari copy chhoti hai, isliye uski sheet turant aa jaati hai. Yahan ghadi mujhe kuch nahi batati; meter batata hai. Maine use reset kiya, 20 November ki sheet kholi aur `/ops/meter` se poochha:

| Sheet | Orders | `trips` | `documentsRead` |
|---|---|---|---|
| 17 November | 3 | 10 | 101 |
| 20 November | 15 | 52 | 143 |

Do alag cheezein galat hain. Trips **us din ke** orders ke saath badhte hain. Aur teen orders ke liye bhi sau documents lagte hain: lagbhag utne jitne hamare paas **kul** orders hain.

## Trips kahan se aate hain

`orders.js` me `sheetOf` us din ke orders ek baar maangta hai. Phir har ek ke liye:

```js
rows.push({ token: order.token, name: await nameOf(order.devotee), ...(await served(order)) });
```

`nameOf` aur `served` chhote local helpers lagte hain. Par `nameOf` database se poochhta hai, aur `served` har dish ke liye ek baar aur. Har sawaal jaldi ka hai. 412 baar teen-chaar sawaal, ek ke baad ek, jaldi ke nahi.

Repair ye hai ki pehle jama karo aur ek baar poochho: us din ke saare number ek `$in` me, aur jawab ek `Map` me.

```js
const found = await devotees.find({ _id: { $in: ids } }).toArray();
return new Map(found.map(({ _id, name }) => [_id, name]));
```

Phir rows memory me bante hain, usi order me jisme orders aaye. Isliye dishes apni jagah par rehte hain, aur jo `Map` me nahi hai wo guest hai.

## Itna padhna kahan se aata hai

Ab teen trips hain, aur documents phir bhi sau. `{ day }` filter sahi hai, par database ke paas ek din dhoondhne ka koi sahara nahi: orders par index sirf `devotee` ka hai. Isliye wo sabke paas se guzarta hai.

```js
await orders.createIndex({ day: 1 });
```

## Aage kya dekhna hai

`served` aur kaun use karta hai? Ek devotee ke orders ki list. Usme bhi yahi galti thi, aur kisi ne shikayat nahi ki, kyunki kisi ke 412 orders nahi hain.

## Chhote repair kyun kaafi nahi

- **Unhi sawaalon par `Promise.all`.** Ab wo ek saath jaate hain, aur tez lagta hai. Ginti utni hi hai, aur Ekadashi par wo line me khade rehte hain.
- **Index nahi.** Trips kam, par har sheet ab bhi saare saal padhti hai.
- **Saare devotees aur dishes poore padh lena.** Kam trips, aur sabse bhare din par sahi. Teen orders ke liye wo har wo devotee padhta hai jo kabhi aaya tha.
- **`$lookup` aur phir `$unwind`.** Jis order me devotee nahi, uske paas unwind karne ko kuch nahi, aur wo sheet se gayab. Guest intezaar karta hai, aur koi pakata nahi. Akela `$lookup`, ya `preserveNullAndEmptyArrays`, chal jaata hai.

## Agli baar jaldi kaise dikhe

Loop ke andar `await` dekho aur poochho ki wo kiska intezaar karta hai. Aur do dinon se test karo, ek chhota aur ek bada: jo cheez ek se doosre me badhti hai, wahi tyohaar par musibat banegi.

## Poora solution

[[code-tabs]]
