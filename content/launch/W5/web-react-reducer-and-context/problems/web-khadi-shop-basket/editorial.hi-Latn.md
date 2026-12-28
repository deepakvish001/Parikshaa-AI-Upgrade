## Idea

Page ke teen parts ko ek hi basket chahiye, isliye uska state in sabke upar hai, `BasketProvider` me. Saare rules ek reducer me saath hain. Row do tarah se jaa sakti hai, aur Undo is par tika hai ki pehle kya tha: har rule ek function me ho to koi button use bhool nahi sakta.

## Step by step

**1. Sabse chhota state.** Sirf rows, aur jo Undo ko chahiye:

```tsx
interface State {
  lines: readonly Line[];
  gone: { line: Line; before: readonly Line[] } | null;
}
```

Bache hue metres, badge aur bill, sab `lines` se nikalte hain. Unhe har baar nikaalo, rakho nahi.

**2. Har badlaav ka ek raasta.** Pehle naye metres nikaalo (Remove ke liye 0), phir faisla karo. Roll se zyada: wahi state wapas do. Zero: row nikaalo aur purani list yaad rakho. Baaki sab: nayi rows, aur `gone` `null`, to undo ka mauka khud khatam ho jaata hai.

**3. Undo sasta hai.** Reducer purani list ko kabhi nahi badalta, isliye pehle wali list poori bachi hai. Undo use wapas rakhta hai, aur row purani jagah, purane metres ke saath hoti hai.

**4. Paise me gino.** `207.2 * 2 + 390.4 * 1.5` JavaScript me `999.9999999999999` deta hai, aur theek ₹1,000 ka kapda lene wale ko rebate nahi milta. Poore paise me sum 100000 hai.

**5. Focus.** Row jaati hai to uska button bhi jaata hai, aur browser focus chhod deta hai. `removed` par chalne wala effect use Undo par le jaata hai. Undo ke baad row ek naya element hai: uska Remove button aate hi uska `ref` function use focus deta hai.

## Aam galtiyan

- **`[...lines, line]` se Undo.** Row lautti hai, par end me.
- **Limit sirf button par.** Shelf par bhi button hai. Rule reducer me hona chahiye; button use bas dikhata hai.
- **`+` par `disabled`.** Keyboard se dabane wale ka focus aakhri aadhe metre par kho jaata hai. `aria-disabled` wahi kehta hai aur focus rakhta hai.
- **End me `toFixed`.** Wo page par galat sum chhupa deta hai, par rebate ka faisla usi se ho chuka hota hai.

## Poora solution

[[code-tabs]]
