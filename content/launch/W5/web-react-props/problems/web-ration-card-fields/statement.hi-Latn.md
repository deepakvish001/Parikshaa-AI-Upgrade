Ek parivaar ne ghar badla hai aur ration card ka form bhar raha hai. Paanch inputs khade hain, aur kisi ko nahi pata ki wo kis kaam ka hai. **`field.jsx` me component `Field` ko poora karo.** Form, `ration-form.jsx`, diya hua hai. Wo `Field` ko paanch baar use karta hai, har baar alag props ke saath:

```jsx
<Field label="Mobile number" hint="10 digits, without +91."
  id="mobile" name="mobile" type="tel" inputMode="numeric" maxLength={10} placeholder="98xxxxxx10" />
```

Ye saare naam likhne ki zaroorat nahi. Function ke brackets me `function Bag({ colour, ...rest })` likho to `colour` ke siwa har prop ek object `rest` me aa jaata hai. Aur `<input {...rest} />` input ko wo sab de deta hai jo `rest` me hai.

Har field me upar se neeche ye hai:

- text `label` wala `<label>`. Wo input ka hai: uska `htmlFor` wahi `id` hai jo form deta hai.
- ek `<input>` jise form ka diya **baaki sab kuch** milta hai, chahe jo ho
- `hint`, class `hint` wale element me

Input ke do niyam:

- Us par class `box` hamesha rehti hai, usi se uska look aata hai. Form `className` bhi de to input par dono hoti hain, jaise `box code`.
- `label` aur `hint` us par attributes bankar nahi aate.

**Example.** `Mobile number` type `tel` ka input hai jisme zyada se zyada 10 characters aate hain, aur placeholder `98xxxxxx10` hai. `Card number` ke input par classes `box` aur `code` hain.
