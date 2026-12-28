Madhur Sweets ke kaanch ke counter me har tray par ek label hai. Aaj har label `Sugar-free` aur `Contains nuts` kehta hai, jalebi wala bhi, aur ab koi labels par bharosa nahi karta. **`tray-label.jsx` me component `TrayLabel` ko aise badlo ki label par koi nishaan tabhi ho jab wo sach ho.** Counter, `sweet-counter.jsx`, apne do buttons ke saath diya hua hai.

Label ko chaar props milte hain: `name`, `price`, aur `sugarFree` aur `nuts`, jo `true` ya `false` hote hain. Naam aur daam taiyaar hain. Nishaan ye hain:

- classes `mark sugar` aur text `Sugar-free` wala element, sirf jab `sugarFree` true ho
- classes `mark nuts` aur text `Contains nuts` wala element, sirf jab `nuts` true ho

Dono ek doosre par depend nahi karte: kisi tray par dono nishaan ho sakte hain, ek, ya koi nahi. Jo nishaan sach nahi hai wo hota hi nahi. Uski jagah koi aur shabd nahi aata, aur koi khaali pill bhi nahi.

"Ye, ya kuch nahi" ke liye braces ke andar `condition && something` hota hai: `{raining && <p>Take an umbrella</p>}` paragraph ko page par tab rakhta hai jab `raining` true ho. Wo `false` ho to React kuch nahi banata.

**Example.** `<TrayLabel name="Kaju katli" price={960} sugarFree={false} nuts={true} />` `Kaju katli`, `₹960 a kg` aur ek nishaan `Contains nuts` dikhata hai.
