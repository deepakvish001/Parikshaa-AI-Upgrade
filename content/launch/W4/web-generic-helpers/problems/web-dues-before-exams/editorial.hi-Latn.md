## Idea

Dono functions `due`, `amount` aur `paid` padhte hain. Isliye dono ko ye maangne honge. Is shape ko ek naam do:

```ts
interface Due { due: string; amount: number; paid: number }
```

Ab har function ke baare me ek sawaal poochho: **kya bulane wale ko uske items wapas milte hain?**

`late` items wapas deta hai. Agar wo `Due[]` leta aur `Due[]` deta, to fine shelf ke saath andar jaata aur bina shelf bahar aata. Isliye use apni ek type chahiye, ek shart ke saath:

```ts
export function late<T extends Due>(items: readonly T[], today: string): T[]
```

`T extends Due` ko aise padho: "`T` kam se kam ek `Due` hai". Usme aur fields bhi ho sakte hain, aur wo bane rehte hain.

`leftToPay` ek number deta hai. Item ka kuch bhi bahar nahi aata, to bachane ko kuch nahi, aur akela `Due` kaafi hai:

```ts
export function leftToPay(items: readonly Due[]): number
```

Jo `T` sirf ek baar likha ho, parameters me, wo kisi ko kisi se nahi jodta. Use hata do, to agle padhne wale ka kaam halka hota hai.

## Kadam dar kadam

**1. Ek item par kitna baaki.** Dono functions ko chahiye, isliye ek hi baar likho: `Math.max(0, item.amount - item.paid)`.

**2. Late wale.** Item tab rakho jab `item.due < today` ho aur kuch baaki ho. `2026-03-02` jaise din text ki tarah bhi sahi compare hote hain, kyunki saal pehle aata hai aur har hissa tay lambai ka hai.

**3. Order.** `filter` ne nayi list banayi hai, isliye use sort karne se bulane wale ki list nahi badalti. Ek hi din wale apne order me rehte hain.

**4. Jod.** `reduce` `0` se shuru hota hai, isliye khaali list ke liye alag line nahi chahiye.

## Aam galtiyan

- **`item.due <= today`.** 10 March ko poems wali book ka due usi din hai. Wo abhi late nahi hui.
- **Bina rok ke `amount - paid`.** Electricity bill me ₹50 zyada diye gaye the, aur jod ₹50 kam aata hai.
- **Sort nahi kiya.** 10 March ko kismat se sahi dikhta hai. 15 March ko poems do purani books ke beech aa jaati hai.
- **`Due[]` andar aur `Due[]` bahar.** `main.ts` ab `fine.shelf` nahi padh sakta.
- **Us error ko chup karane ke liye `any`.** Phir bill se bhi shelf maang sakte ho, aur koi nahi tokta.

## Poora solution

[[code-tabs]]
