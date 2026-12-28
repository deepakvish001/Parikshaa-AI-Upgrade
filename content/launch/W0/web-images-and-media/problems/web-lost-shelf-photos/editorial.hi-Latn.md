## Idea

Picture unse baat karti hai jo use dekh sakte hain. Baaki sab ke liye `alt` bolta hai: screen reader use padh kar sunata hai, aur file load na ho to browser wahi text dikhata hai.

Isliye ye mat poochho ki "picture me kya hai?". Poochho **"ye picture yahan kyun hai?"** Is page par jawab hai: taaki maalik apni cheez pehchaan le. `alt` ko bhi yahi kaam karna hai.

## Kadam-kadam

**1. Cheez ka naam lo.** `Umbrella` sabse pehle, ya shuru me hi. Sunne wala turant jaan leta hai ki aage sunna hai ya nahi.

**2. Khaas nishani jodo.** Umbrella bahut students ke paas hai. Neela, lakdi ke handle wala kisi ek ka hi hai:

```html
<img src="umbrella.svg" width="240" height="240" alt="Blue umbrella with a curved wooden handle">
```

**3. Wahin ruk jao.** Kapde ki chamak se kisi ka kaam nahi banta. Zyadatar pictures ke liye ek chhoti si line kaafi hai.

**4. Baaki teeno ke saath bhi yahi karo.** Tiffin me sticker, ring me keys ki ginti, cap me pompom.

## Aam galtiyan

- **File ka naam.** `umbrella.svg` computer ke kaam ka naam hai.
- **"Photo of …".** Zyadatar screen readers khud bata dete hain ki ye image hai. Sunne wala wahi baat do baar sunta hai, ek page par chaar baar.
- **Sirf ek shabd.** `Keys` sach hai, par khoyi cheezon ki shelf par bekaar hai.
- **`alt` ki jagah `title`.** Wo mouse ke liye chhota sa dabba hai. Wo `alt` ki jagah nahi leta.
- **`alt` hi nahi.** Tab kuch screen readers file ka naam padh dete hain.

Yahi photo kisi dukaan ke page par ho to `alt` alag hoga, shayad size ke saath. Sahi shabd page ke kaam par depend karte hain.

## Poora solution

[[code-tabs]]
