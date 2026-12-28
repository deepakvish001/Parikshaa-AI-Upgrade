## Idea

`document.createElement` tag ka naam dekhta hai aur bilkul wahi type deta hai: `"a"` se `HTMLAnchorElement`, `"img"` se `HTMLImageElement`, `"button"` se `HTMLButtonElement`. Har type ki apni properties hain. Isliye galat element par lagi property editor me hi error hai, page par bekaar button nahi.

## Kadam dar kadam

**1. Pehla error padho.** `Property 'href' does not exist on type 'HTMLButtonElement'`. Saade JavaScript me wo line chal jaati hai, aisi cheez likhti hai jise koi nahi padhta, aur button kahin nahi le jaata. Jiska address ho wo link hai:

```ts
const name = document.createElement("a");
name.href = stall.place;
```

**2. Doosra error padho.** `textContent` text leta hai, aur `stall.left` number hai. Page ko waise bhi vaakya chahiye, aur uske teen roop hain: koi nahi, ek, kai. Chhota function `seatText` teeno ko rakhta hai.

**3. Jo koi error nahi maangta, wo bhi bharo.** Types ko nahi pata ki picture ko `alt` chahiye. Wo kaam tumhara hai, aur button, uska text aur uska click bhi.

**4. On aur off ke liye property lo.** `button.disabled` ek `boolean` hai, isliye comparison seedha usme jaata hai: `stall.left === 0`.

**5. Text ko text ki tarah daalo.** `textContent` se naam `<Code> & Play` ka har nishaan dikhta hai.

## Aam galtiyan

- **Naam ke liye `innerHTML`.** Browser `<Code>` ko tag samajhta hai aur sirf ` & Play` bachta hai. Naam kisi anjaan ne likha ho to script bhi chal sakti hai.
- **`setAttribute("disabled", "false")`.** Attribute maujood hai, uska shabd kuch bhi ho, isliye har button band hai.
- **Button jo script se jump karta hai.** Address nahi, naye tab me kholna nahi, aur screen reader use button kehta hai.
- **Helper jo properties me `any` leta hai.** Chhota hai, par `hreff` bhi build ho jaata hai.

## Poora solution

[[code-tabs]]
