Choodiyon ki dukaan do lists dikhati hai: colours, jo saade texts hain, aur sets, jo objects hain. Dono ke liye ek hi picker hai. **`picker.ts` me `PickerOptions` aur `createPicker(box, options)` likho.** Baaki files fixed hain; `box` ek list hai jisme `role="listbox"` hai.

**Options**

- `items`: ek readonly list
- `text(item)`: kya dikhana hai. Na diya ho to item khud, text ki tarah
- `isOff(item)`: sold out hai ya nahi. Na diya ho to kuch bhi sold out nahi
- `onPick(item)`: chune gaye item ke saath bulaya jaata hai

`PickerOptions` **bina kisi type ke naam ke** matlab texts ka picker; `PickerOptions<BangleSet>` sets ka hai. `rules.ts` me aisi lines hain jinhe rokna zaroori hai, har ek `@ts-expect-error` ke neeche; tumhare types kisi ko jaane dein, to wo comment khud error ban jaata hai, aur Submit fail hota hai. `picker.ts` me `any` ya `as` mat lagao.

**Page**

- Har item `box` me ek `role="option"` hai, jiska `aria-selected` `"true"` ya `"false"` hai. Sold out wale par `aria-disabled="true"` hai aur wo kabhi chuna nahi jaata.
- Ek option par `tabindex="0"` hai: pehla jo sold out nahi, baad me wo jis par aakhri baar gaye ya jise chuna. Kisi aur par nahi.
- `ArrowDown`, `ArrowUp`, `Home` aur `End` focus ko le jaate hain, sold out walon ko chhodkar. Kinaron par wo wahin rehta hai. Sirf jaane se kuch chuna nahi jaata.
- `Enter`, `Space` ya click chunta hai. Chune hue ko phir chunne par `onPick` nahi bulaya jaata.

**Example.** Sets me `End` `Oxidised, ₹150` par jaata hai, kyunki Silk thread sold out hai. `Enter` `Set: Oxidised, ₹150, 5 left` likhta hai.
