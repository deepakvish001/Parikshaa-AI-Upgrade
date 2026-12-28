## Idea

Wall par ek hi listener hai, har locker ke liye, unke liye bhi jo baad me aate hain: button ka click upar wall tak jaata hai. Is aaram ki keemat ye hai ki `event.target` wall ke andar ka kuch bhi ho sakta hai, isliye uska type sirf `EventTarget | null` hai. Aur locker jo `data-…` me rakhta hai wo hamesha text hai, ya hai hi nahi: `string | undefined`.

## Kadam dar kadam

**1. Target se locker tak.**

```ts
if (!(event.target instanceof Element)) return;
const button = event.target.closest(".locker");
if (!(button instanceof HTMLElement)) return;
```

Pehli line se `closest` milta hai. Wo us element se shuru hota hai jis par click gira aur bahar ki taraf dekhta hai, isliye number, rent aur button teeno ek hi locker tak le jaate hain. Beech ki jagah me wo `null` deta hai, aur `null instanceof HTMLElement` false hai: ek hi test dono kaam karta hai, ye bhi aur type bhi. `dataset` sirf `HTMLElement` ke paas hai, saade `Element` ke paas nahi.

**2. Text se turant bahar.** `Number(button.dataset.number)` ke baad wo number hai. Muft locker ke paas `data-rent` nahi hai, aur `Number(undefined)` `NaN` hai. Koi type error ye nahi batata, kyunki `Number` kuch bhi le leta hai. `?? 0` gayab rent ko value deta hai.

**3. Yaad rakho aur dikhao.** Number se locker tak ka ek `Map` yaad rakhta hai ki kya chuna hai. `delete` batata hai ki hataane ko kuch tha ya nahi, isliye ek hi line chhodti bhi hai aur chunti bhi. Jawab `a.number - b.number` se sort hota hai.

## Aam galtiyan

- **`if (!number) return;`** Gayab number ke liye likha tha, par locker 0 ko bhi bahar kar deta hai. Text ko number banane se pehle `undefined` se milao.
- **Khaali `sort()`.** Array me numbers hon tab bhi wo text ki tarah milata hai: `10` `9` se pehle aata hai.
- **Har locker par alag listener.** Jab loop chala tab lockers 100 aur 101 the hi nahi.
- **`as HTMLElement`.** Wo kuch poochhta nahi. Beech ki jagah me value `null` hai jabki type kehta hai ki locker hai, aur uske baad ka test chhoot jaaye to koi nahi batata.

## Poora solution

[[code-tabs]]
