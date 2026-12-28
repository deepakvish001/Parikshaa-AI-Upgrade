## Idea

Dukaan ke zyadatar pickers me saade texts hote hain. Har baar `PickerOptions<string>` likhna thakaane wala hai. Type ka bhi default ho sakta hai, bilkul parameter ki tarah:

```ts
export interface PickerOptions<T = string> {
```

Ab akela `PickerOptions` matlab texts, aur `PickerOptions<BangleSet>` matlab sets. Default tabhi lagta hai jab koi type na likha ho aur values se bhi na padha ja sake. `createPicker(box, { items: sets, … })` me TypeScript `T` ko `items` se padhta hai, isliye wahan koi use nahi likhta.

## Kadam dar kadam

**1. Jo options nahi diye, unhe value do.**

```ts
const { items, text = String, isOff = () => false, onPick } = options;
```

`String` khud ek function hai jo kisi bhi value ka text banata hai, isliye wo theek baithta hai.

**2. Jo options chune ja sakte hain unki list rakho.** `free` me sirf wahi hain. Phir arrow keys is list me 1 jodti ya ghatati hain, aur sold out option raaste me aata hi nahi. `Math.max` aur `Math.min` jagah ko list ke andar rakhte hain.

**3. Ek hi tab stop ko ghumao.** Sirf ek option par `tabindex="0"` hai, isliye Tab list me ek baar aata hai aur agli baar dabaane par bahar jaata hai. Har move `0` naye option ko de deta hai.

**4. Keys se click karwao.** `Enter` aur `Space` `free[at].click()` bulate hain. Phir chunne ka niyam ek hi jagah likha hai, mouse aur keyboard dono ke liye.

## Aam galtiyan

- **Sold out sirf keyboard ke liye.** Arrows use chhod dete hain, par click se wo phir bhi chun liya jaata hai.
- **Jaate jaate chun lena.** Aakhri set tak neeche jaane me raaste ka har set slip par aa jaata hai.
- **Tab stop pehle option par hi rehna.** Focus to jaata hai, par Tab aur Shift+Tab ke baad insaan wapas upar hota hai.
- **`<T = any>`.** Default waisa hi dikhta hai, par phir text par `word.price` bhi chal jaata hai.

## Poora solution

[[code-tabs]]
