## Idea

Bheje gaye form ka ek result hota hai, aur page par sab kuch usi se nikalta hai: faults, clash, receipt, focus aur fields ke texts. Isliye **aakhri answer aur jo likha gaya tha, dono ko saath** rakho, aur form usi se banao.

## Kadam dar kadam

**1. Ek action jo agli state lautata hai.**

```tsx
const [{ written, answer }, action] = useActionState(send, { written: empty, answer: null });
```

`send` ko `FormData` milta hai, wo server ka wait karta hai aur dono hisse lautata hai. Naya answer purane ko poora badal deta hai, isliye koi fault peeche nahi reh sakta.

**2. Texts wapas do.** Action ke baad React us form ko reset karta hai jiske fields controlled nahi hain. Reset default wapas laata hai, khaali nahi karta. `defaultValue={written[name]}` ke saath default wahi hai jo user ne bheja, ya receipt ke baad khaali.

**3. Button apne form ko jaanta hai.** `useFormStatus` form ke **andar** wale component ko batata hai ki action chal raha hai. Khud `HallForm` me wo hamesha `false` kehta. Disabled submit button Enter ko bhi rokta hai.

**4. Fault ko field se jodo.** `aria-invalid` kehta hai ki kuch galat hai, `aria-describedby` focus aane par text padh kar sunata hai. `answer` par ek effect har answer par ek baar focus le jaata hai, jab naye faults page par aa chuke hote hain.

## Ek aur tareeka

Chaar controlled values, `onSubmit` me `preventDefault`, aur do aur states: answer ke liye aur sending ke liye. Ye lamba hai, par fields apne aap khaali nahi hote.

## Aam galtiyan

- **Fields bina default ke.** Pehli baar mana hone tak sab theek hai: phir user chaaro dobara likhta hai.
- **Naye faults purane me jodna.** Jo field theek kar diya gaya wo laal hi rehta hai.
- **Button ka text badla par `disabled` nahi.** Doosra press line me lag jaata hai, aur hall ko do requests milti hain.
- **Focus action ke andar badalna.** Tab tak faults page par nahi hain, isliye dhoondhne ko kuch nahi hota.

## Poora solution

[[code-tabs]]
