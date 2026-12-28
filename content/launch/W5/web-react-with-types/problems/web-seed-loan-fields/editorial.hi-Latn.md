## Idea

`Field` ek `<input>` hai jiske saath label laga hai. To uske props wahi hain jo `<input>` ke hain, aur thode se zyada. Bas isi tarah likh do, phir kuch bhi ginana nahi padta: na aaj, na agle saal jab kisi ko ek aur attribute chahiye.

## Kadam dar kadam

**1. Type udhaar lo.** `ComponentProps<"input">` me wo sab hai jo React me `<input>` leta hai: attributes, events aur `ref`. `onChange` ke `event` ka type bhi isi ke saath aata hai, aur `maxLenght` wala error bhi.

**2. Joda ek union hai.** Question mark wale do props ek ko doosre ke bina aane denge. Union un do cases ka naam leta hai jinka matlab hai:

```tsx
type Unit =
  | { unit: string; unitName: string }
  | { unit?: undefined; unitName?: undefined };
```

`&` use baaki se jodta hai.

**3. Apna nikaalo, baaki aage do.** `...rest` har wo prop samet leta hai jiska naam humne nahi liya, aur `<input {...rest}>` sab input ko de deta hai. React 19 me `ref` baaki props jaisa hi hai, isliye wo bhi saath chala jaata hai.

**4. `id` ek hi baar tay karo.**

```tsx
const inputId = id ?? ownId;
```

Label aur input dono `inputId` use karte hain. Agar sirf ek kare, to dono ka rishta toot jaata hai.

**5. Classes jodo.** Caller field ke look me kuch jodna chahta hai, use hatana nahi.

**6. Nishaan aankhon ke liye hai.** Screen reader `ac` ko do letters ki tarah padh sakta hai. Isliye nishaan usse chhupa hai, aur label me `in acres` shabd hain.

## Aam galtiyan

- **`className="input" {...rest}`.** Baad wala jeetta hai, isliye caller ki class `input` ki jagah le leti hai aur box ka look chala jaata hai.
- **Caller ki `id` sirf input par.** Label tab aisi id dikhata hai jo page par hai hi nahi, aur field ka naam nahi rehta.
- **Haath se bani attributes ki list.** Usme `onBlur` aur `aria-describedby` nahi hain, aur koi error nahi aata.
- **`[name: string]: any`.** Har prop chal jaata hai, galat likha hua bhi.

## Poora solution

[[code-tabs]]
