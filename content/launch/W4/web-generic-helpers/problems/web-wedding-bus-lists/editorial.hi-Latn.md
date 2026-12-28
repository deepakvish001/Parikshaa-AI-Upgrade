## Idea

In functions me do types saath saath chalti hain: item aur uski key. Item `Guest` hai. Key ek call me bus ka naam hai aur agli call me number. Dono ko apna apna letter do, aur TypeScript har call par dono khud bhar deta hai.

```ts
export function groupBy<T, K>(items: readonly T[], keyOf: (item: T) => K | null): Map<K, T[]>
```

`T` `items` se padha jaata hai. `K` us cheez se padha jaata hai jo tumhara `keyOf` wapas deta hai. `guest.bus` ke liye wo teen bus ke naamon me se ek hai ya `null`; `null` type me pehle se likha hai, isliye `K` sirf teen naam hai. Isi wajah se `byBus.get("Green")` rok diya jaata hai.

## Kadam dar kadam

**1. Sirf `null` ko chhodo.** `===` se compare karo, kyunki `0` ek asli stop hai.

```ts
if (key === null) continue;
```

**2. List dhoondho, ya nayi shuru karo.** `get` `undefined` de sakta hai, aur type ye batata bhi hai. Kisi key ka pehla item nayi list me turant jaana chahiye.

```ts
const group = groups.get(key);
if (group) group.push(item);
else groups.set(key, [item]);
```

`Map` yaad rakhta hai ki keys kis order me aayi, isliye list ki pehli bus hi pehla box hai. Saada object number keys ko chhote se bade order me laga deta.

**3. Index me ek hi item hai.** Uska type `Map<K, T>` hai, bina `[]` ke. Jo key pehle se hai us par `set` purana mita deta hai, isliye pehle `has` se dekho.

## Aam galtiyan

- **`groups.set(key, [])`.** List ban gayi, par jis mehmaan ki wajah se bani wahi chhoot gaya.
- **`if (!key)`.** Ye `null` ko chhodta hai, aur stop `0` ko bhi. Hall wale sab gaayab.
- **Har baar `index.set(key, item)`.** Token 14 aakhri mehmaan ka ho jaata hai, jabki pehle Joseph ka tha.
- **`any`.** Errors chale jaate hain, aur phir Green bus bhi chal jaati hai. `rules.ts` pakad leta hai.

## Poora solution

[[code-tabs]]
