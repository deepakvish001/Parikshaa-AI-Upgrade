## Idea

Object ka type vaadon ki list hai: is object me `rent` hai, aur wo number hai. TypeScript sirf wahi maanta hai jo type kehta hai. Data me rent shuru se tha, par `Room` ne uska naam hi nahi liya, isliye use karne wali har line error thi.

## Kadam dar kadam

**1. Pehle errors padho.** `rooms.ts` ki line 5 par `'beds' does not exist in type 'Room'`: data ek aisa field laaya hai jiska naam type me nahi. `room.ts` me `Property 'beds' does not exist on type 'Room'`: tum aisa field maang rahe ho jiska vaada type ne nahi kiya. Dono ek hi jagah dikhate hain, type.

**2. Fields likho.** Table se lo, har ek ke baad semicolon.

```ts
export type Room = {
  name: string;
  beds: number;
  attachedBath: boolean;
  rent: number;
};
```

Ab `rooms.ts` aur `main.ts` ke errors bhi chale jaate hain. Ek hi type teen files me lagta hai, isliye ek sudhaar teeno ke kaam aata hai.

**3. Functions poore karo.** Error koi nahi bacha, par page abhi bhi galat hai. Types ye dekhte hain ki value kis kism ki hai, tumhara hisaab nahi.

```ts
return room.rent * nights;
```

Details ke liye do chhote sawaal poochho: kya bed ek hi hai, aur kya bath attached hai? `attachedBath` boolean hai, isliye `?` se pehle akela khada ho sakta hai.

## Aam galtiyan

- **Type ki jagah value likh dena.** `rent: 900` type ki tarah chal jaata hai, par matlab hota hai "hamesha theek 900". `number` likho.
- **`rent: string`.** Tab `rooms.ts` laal ho jaata hai: `Type 'number' is not assignable to type 'string'`. Type ko data par baithna chahiye.
- **`rent: any`.** Errors chup ho jaate hain, aur uske baad `room.rent.length` par bhi koi nahi tokta.
- **`1 beds`.** Ye compiler ko nahi dikhta. Garden side bhi dekh lo.

## Poora solution

[[code-tabs]]
