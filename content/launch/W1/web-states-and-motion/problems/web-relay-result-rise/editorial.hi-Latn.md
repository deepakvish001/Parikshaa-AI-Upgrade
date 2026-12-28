## Idea

Transition ko ek haalat se doosri haalat ka badlaav chahiye. **Animation** apni tasveerein khud laati hai: `@keyframes` batata hai shuruaat aur ant, aur ek rule batata hai kaun, kitni der aur kab. Isliye ek harkat teen bars ke kaam aati hai, aur fark sirf rukne ka hai.

## Kadam-kadam

**1. Harkat, ek baar.** Stage apne floor ke neeche ki cheez kaat deta hai, isliye `translateY(100%)`, yaani bar ki apni oonchai, use nazar se bahar rakhta hai:

```css
@keyframes rise {
  from { opacity: 0; transform: translateY(100%); }
  to { opacity: 1; transform: none; }
}
```

**2. Rest me aur chalte hue.** `shown` ke bina bar nahi dikhta. Uske saath animation shuru hoti hai, har baar jab class wapas aaye:

```css
.bar { opacity: 0; }
.shown .bar { animation: rise .6s ease-out both; }
```

**3. Delays.** `.second` ke liye `1.5s` aur `.first` ke liye `3s`. Ye chhote `animation` ke baad aane chahiye, ya unka wazan zyada ho, kyunki chhota roop delay ko wapas `0s` kar deta hai.

**4. Shabd `both`.** Animation sirf chalte waqt raaj karti hai. **Fill** use lamba karta hai: `backwards` delay ke dauraan pehli tasveer rakhta hai, `forwards` ant ke baad aakhri, aur `both` dono karta hai. Yahan `.bar` ka `opacity: 0` intezaar ko pehle hi sambhal leta hai, par akele `forwards` se tum usi line ke bharose rehte.

## Aam galtiyan

- **Fill nahi.** Bar sundar uthta hai, aur `0.6s` baad gayab, kyunki `.bar` ab bhi `opacity: 0` kehta hai.
- **`.shown .bar` me `opacity: 1` par `backwards` nahi.** Ab bars rehte hain, par winner ka naam bulane se teen second pehle hi wo dikh jaata hai.
- **`height` ko animate karna.** Browser har frame me page ka layout phir banata hai, aur bar ke shabd dab jaate hain.
- **Teen naam ke teen keyframes.** Phir agla badlaav teen jagah karna padta hai.

## Poora solution

[[code-tabs]]
