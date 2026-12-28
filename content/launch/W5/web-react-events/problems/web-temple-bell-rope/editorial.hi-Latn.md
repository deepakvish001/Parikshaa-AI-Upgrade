## Idea

Function bhi ek value hai, jaise text ya number. Use kisi ko de sakte ho jo baad me call karega. `onClick` ko yahi chahiye: ek function jise React apne paas rakhta hai aur click aane par call karta hai. Brackets `()` ka matlab hai "abhi karo". Unke bina tum bas batate ho ki kaunsa function hai.

## Kadam dar kadam

**1. Props se function lo.** Page naam ke saath `onRing` bhi neeche deta hai:

```jsx
export default function BellRope({ bell, onRing }) {
```

**2. Use button ko do.**

```jsx
<button type="button" className="rope" onClick={onRing}>Ring the {bell}</button>
```

`onRing` ke baad brackets nahi hain. Component bante waqt kuch nahi bajta. Har click par React function ko ek baar call karta hai.

**3. Do ghantiyon ke liye aur kuch nahi chahiye.** Page har `BellRope` ko uska apna `onRing` deta hai, isliye har button apni ghanti bajata hai. Component ko board ka pata hi nahi hai.

`onClick={() => onRing()}` bhi likh sakte ho. Ye ek naya chhota function hai jo khud call hone par `onRing` ko call karta hai. Ye bhi sahi hai, bas yahan lamba hai.

## Aam galtiyan

- **`onClick={onRing()}`.** Ye page bante waqt hi function call kar deta hai. Kisi ke aane se pehle board 2 rings dikhata hai. Button ko wo milta hai jo call ne lautaya, yaani `undefined`, isliye click se kuch nahi hota.
- **`onClick={() => onRing}`.** Ab click aisa function chalata hai jo `onRing` ka sirf naam leta hai, use call nahi karta. Kuch nahi bajta.
- **Button ki jagah `span`.** Mouse chalta hai, par Enter aur Space se kuch nahi hota. Asli `button` ye dono muft me deta hai.

## Poora solution

[[code-tabs]]
