## Idea

Teen baatein chaar parts se guzarti thi, aur kaam unka sirf aakhri parts ko tha. Naye desk ki alag baatein hon to har file me naye props lagenge. Ise ulta karo: baatein desk jaanta hai, isliye tukde desk hi draw kare, aur layout bas bataye ki kaunsa tukda kahan rahega.

## Kadam dar kadam

**1. Desk apni cheezein khud draw karta hai.**

```jsx
<Layout
  title={`${candidate}'s desk`}
  badge={<span className="badge">Seat {seat}</span>}
  menu={<button type="button" onClick={onCall}>Call the invigilator</button>}
>
```

`onCall` usi file me use hota hai jise wo mila. Wo bane hue button ke andar chala jaata hai, aur raaste me kisi ko uska naam nahi likhna padta.

**2. Layout parts ko ek doosre ke andar rakhta hai.**

```jsx
<Header title={title}>
  <Toolbar>
    {badge}
    <CornerMenu>{menu}</CornerMenu>
  </Toolbar>
</Header>
```

Ek nazar me dikhta hai ki kiske andar kya hai. `Header`, `Toolbar` aur `CornerMenu` ab ek doosre ko import nahi karte.

**3. Chhote parts ke paas bas apna kaam bachta hai.** Header ke paas uski patti, toolbar ke paas uski row. Corner menu jaanta hai ki wo khula hai ya nahi, kyunki ye uski apni baat hai. Andar jo hai wo `children` hai.

## Aam galtiyan

- **Layout me condition.** `candidate ? … : …` do desk tak chalta hai. Teesra desk aaya to layout phir kholna padega.
- **Layout ka apna badge.** Khaali chhodi gayi jagah bhi ek jawab hai: yahan badge nahi hai.
- **`Layout` ke andar bana component.** `const Corner = () => …` har draw par naya component hota hai. React purana menu hata deta hai aur ek band menu se phir shuru karta hai.

## Poora solution

[[code-tabs]]
