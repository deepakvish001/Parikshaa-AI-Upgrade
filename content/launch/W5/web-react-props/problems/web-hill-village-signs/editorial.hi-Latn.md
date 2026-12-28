## Idea

Component ek function hai, aur props wo hain jo use diye jaate hain. Parent unhe attributes ki tarah likhta hai. React unhe ek object me jama karta hai aur tumhare function ko usi ke saath bulata hai. Pehle patthar ke liye wo object `{ name: "Kothgaon", height: 1240, distance: 8 }` hai.

Isliye har gaon ke liye ek hi component kaafi hai. Patthar ka dhaancha component me hai, aur data bahar se aata hai.

## Kadam dar kadam

**1. Object lo.** Function ko ek parameter do:

```jsx
export default function VillageSign(props) {
```

**2. Jahan haath se likhi value thi, wahan prop rakho.** Braces text se JavaScript me le jaate hain:

```jsx
<h2 className="name">{props.name}</h2>
<p className="distance">{props.distance} km</p>
```

Braces ke bahar ka ` km` aam text hi rehta hai.

**3. Feet nikaalo.** Braces me sirf naam nahi, koi bhi expression aa sakta hai:

```jsx
<p className="feet">{Math.round(props.height * 3.28)} ft</p>
```

`height={1240}` braces me likha gaya tha, isliye wo number hai aur tum use guna kar sakte ho. 1240 guna 3.28 hota hai 4067.2, aur round karne par 4067.

**Other road** dabane par parent wahi signs doosre props ke saath banata hai. Tumhara function bas naye object ke saath phir chal jaata hai.

## Aam galtiyan

- **Braces nahi lagaye.** `<h2>props.name</h2>` seedha text hai, isliye har patthar par "props.name" likha aata hai.
- **Ek value haath ki likhi reh gayi.** `4067 ft` wahin raha to pehla patthar sahi lagta hai aur baaki galat hote hain. Hamesha doosra bhi dekho.
- **`Math.round` ki jagah `Math.floor`.** Wo hamesha neeche jaata hai. 970 metre 3181.6 feet hain: sabse paas ka poora number 3182 hai, 3181 nahi. Pehli road par fark nahi dikhta, doosri par dikhta hai.
- **Bahut pehle round karna.** `Math.round(props.height) * 3.28` metre ko round karta hai, jo pehle se poore hain. Feet 4067.2 hi rehte hain.

## Poora solution

[[code-tabs]]
