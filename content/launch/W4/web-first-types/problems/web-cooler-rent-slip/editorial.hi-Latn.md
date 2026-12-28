## Idea

Kuch values hamesha nahi hoti. TypeScript chahta hai ki tum function ki pehli line me batao ki kaunsi. Iske do nishaan hain. `off = 10` ka matlab hai "kuch na mile to 10 lo". `note?: string` ka matlab hai "ye gayab ho sakta hai, main sambhaal lunga".

## Kadam dar kadam

**1. Error padho.** `Expected 4 arguments, but got 2` ye error `main.ts` me hai, `slip("Meera Joshi", 5)` par. Call theek hai. Function hi zyada maang raha hai.

**2. Discount ko uski aam value do.** Type nahi likha, kyunki `10` khud keh deta hai `number`:

```ts
export function slip(name: string, days: number, off = 10, note?: string): string {
```

Default tabhi aata hai jab value ho hi nahi ya `undefined` ho. `0` diya gaya tha, isliye wo `0` hi rehta hai: koi discount nahi.

**3. Note par nishaan lagao: `?`.** Ab `main.ts` ke errors chale gaye, par page ab bhi `(undefined)` chhaapta hai. Function ke andar `note` ab text hai ya `undefined`, aur template dono ko bina chetaavni ke chhaap deta hai.

**4. Chhaapne se pehle poochho.**

```ts
return note ? `${text} (${note})` : text;
```

Jo parameters gayab ho sakte hain, wo aakhir me aate hain. Isi wajah se chhoti call `slip(name, days)` chal paati hai.

## Aam galtiyan

- **`off || 10`.** `||` ke liye `0` ka matlab hai kuch nahi, isliye Farida Khan ₹270 deti hai, ₹300 nahi. Types chup hain: dono number hain.
- **Sirf `?` laga dena.** Isse chhoti call chal jaati hai, par value nahi milti. Kiraya tab `NaN` hota, aur yahan compiler sach me batata hai: `'off' is possibly 'undefined'`.
- **`note: any`.** Phir note ki jagah number ya list bhi chali jaayegi.

## Poora solution

[[code-tabs]]
