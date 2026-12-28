## Idea

Hook apna code baantta hai, apni state kabhi nahi. `useState` apni value us component ke liye rakhta hai jo abhi chal raha hai, isliye `useBag` ki har call ek naya bag banati hai. Patti, shelf aur slip ke paas teen bag the, aur bharta sirf shelf ka tha.

Isliye pehle gino ki kahani me kitne bag hain. Ek hai. Phir hook ek hi baar bulaya jaata hai, us sabse paas ke component me jo un sabke upar hai jinhe bag chahiye. Yahan wo `Counter` hai.

## Kadam dar kadam

**1. Hook ko parent me bulao.**

```jsx
const { bag, count, total, putIn, takeOut, empty } = useBag();
```

**2. Har hisse ko jo chahiye wo neeche do, values bhi aur functions bhi.**

```jsx
<BagBadge count={count} onEmpty={empty} />
<Shelf bag={bag} onPutIn={putIn} />
<PaySlip bag={bag} total={total} onTakeOut={takeOut} />
```

**3. Teeno hisson se `useBag` hatao.** Wo apne props padhte hain aur kuch nahi rakhte. Click parent ka function bulata hai, parent ki state badalti hai, aur teeno usi bag ke saath phir bante hain.

Hook khud zara bhi nahi badla. Wo sahi tha, bas galat jagah bulaya ja raha tha.

Beech me bahut saare levels hon to context ya React ke bahar ka chhota store yahi kaam karta hai. Dono ka rule wahi hai: ek bag, aur sab usi ko padhte hain.

## Aam galtiyan

- **Ek hissa chhoot gaya.** Slip ab bhi `useBag` bulati hai to wo `To pay: ₹0` par rehti hai, jabki baaki do sahi hain.
- **Value parent se, par function apni call se.** Patti sahi number dikhati hai, par uska **Empty the bag** ek aisa bag khaali karta hai jo kisi ko dikhta nahi. **Take one out** me bhi yahi ho sakta hai. Function usi state ka hai jiske saath wo bana.
- **Effect se bag ko upar copy karna.** Phir do bag hain jo tabhi tak ek jaise hain jab tak koi copy na badle: **Empty the bag** ke baad patti khaali hai aur shelf par ab bhi `0 left` hai. Yahan effect chahiye hi nahi, kyunki React ke bahar ki koi cheez shaamil nahi.

## Poora solution

[[code-tabs]]
