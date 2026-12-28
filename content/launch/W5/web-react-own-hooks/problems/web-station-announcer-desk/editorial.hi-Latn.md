## Idea

Hook use karne wala uske functions ko effects, timers aur yahan jaisi line me daalta hai. Wahan function ke do kaam hain jo ulte lagte hain. Use **wahi rehna** hai, warna effect phir chalta hai. Aur use **sabse nayi state pata** honi chahiye, warna wo purani queue par kaam karta hai. Dono saath chalte hain jab function state khud nahi padhta, bas React ko batata hai ki agli state kaise banegi.

## Kadam dar kadam

**1. Desk ki ek state.** Queue se text nikaalna aur use bajana ek hi kadam hai, isliye dono saath rehte hain:

```ts
const [desk, setDesk] = useState<Desk>({ playing: null, waiting: [] });
```

**2. Functions jinhe apne draw se kuch nahi chahiye.**

```ts
const add = useCallback((text: string) => {
  setDesk((now) => ({ ...now, waiting: [...now.waiting, text] }));
}, []);
```

Khaali list ke saath `useCallback` har baar pehle draw wala function deta hai. Yahan ye safe hai, kyunki `now` React se aata hai, draw se nahi. `setDesk` bhi hamesha wahi function hai. Ek click me teen calls: har ek ko wo desk milta hai jo pichhli call ne banaya.

**3. Khaali queue kuch nahi badalti.**

```ts
const [first, ...rest] = now.waiting;
return first === undefined ? now : { playing: first, waiting: rest };
```

Khud `now` lauta do, aur state jaisi thi waisi rehti hai.

`useReducer` bhi yahi kaam achha karta hai: uska `dispatch` kabhi nahi badalta, aur har function ek action bhejta hai.

**4. Koi function text wapas nahi deta.** React andar wala function baad me chala sakta hai, isliye `playNext` ko text abhi pata nahi hota. Jo baja wo `playing` me hai.

## Aam galtiyan

- **Saade functions.** Queue sahi hai, par field ka har letter desk ko phir draw karta hai, aur panel ginta jaata hai: `Joined 2 times`, `Joined 3 times` aur aage.
- **`useCallback` jiski list `[]` hai, aur andar `[...waiting, text]`.** Join ek baar hota hai, par use hamesha pehli, khaali queue pata hai. Har naya announcement baaki sab ko nikaal deta hai.
- **Ref jise effect bharta hai.** Ek click me ek call ho to sahi. Send three at once dabao: teeno wahi purani queue padhte hain, aur sirf aakhri bachta hai.
- **Khaali queue par `first ?? null`.** Play next ek baar zyada dabao, aur loudspeaker par `Nothing yet` aa jaata hai.

## Poora solution

[[code-tabs]]
