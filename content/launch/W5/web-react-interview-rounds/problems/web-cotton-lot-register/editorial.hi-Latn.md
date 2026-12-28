## Idea

Is page par insaan saat cheezein badal sakta hai: teen filters, sort, page ka size, page aur ticks. Inhe rakho, aur kuch nahi. List, page, ginti, head box ki haalat aur truck wali line, sab har drawing me nikaale jaate hain, hamesha ek hi disha me: **filter, sort, kaato**.

## Kadam dar kadam

**1. List.** `filter` naya array deta hai, isliye use sort karne se register nahi badalta:

```tsx
if (sort) list.sort((a, b) => compare(a, b, sort.column) * (sort.down ? -1 : 1));
```

`sort` barabar walon ko unke order me rakhta hai. Down ke liye sirf sign palatne se bhi ye bana rehta hai. Koi sort na ho to wahi register ka apna order hai.

**2. Page kahan hai?** Page ka number mat rakho, `first` rakho, yaani uske pehle lot ki jagah. Number 3 ka matlab har size ke saath badalta hai; lot ka nahi. Size badalna phir ek line hai:

```tsx
setFirst(first - (first % next));
```

**3. Lot number se ticks.** Numbers ka `Set` pages ya filters ke baare me kuch nahi jaanta, isliye use kuch bigaad nahi sakta. Head box is page ke lots ko set se milata hai. Press sirf unhi ko jodta ya hatata hai.

**4. Kinaare.** `disabled` button tumhari ungli ke neeche se focus kho deta hai. `aria-disabled` sirf batata hai, isliye press ko khud bhi dekhna hai.

## Aam galtiyan

- **Down ke liye `reverse()`.** Barabar lots bhi palat jaate hain.
- **Page ka number rakhna.** `11 to 15` se tum `41 to 47` par pahunchte ho.
- **Head box naya set shuru karta hai.** Baaki pages ke ticks chale gaye, aur ginti ke siwa kahin dikhta nahi.
- **Aakhri page par `disabled`.** Keyboard wala phir sabse upar se shuru karta hai.

## Interview me

Paanch minute do lists par lagao: insaan kya badalta hai, aur usse kya nikalta hai. Phir filters aur ginti, pages, sort, ticks, isi order me, kyunki har ek agle ke bina chalta hai. Size aur kinaare aakhir ke liye chhodo. Interviewer dekhta hai ki tumhare paas kitni kam states hain, aur poochta hai ki filter se chhupe ticks ka kya hota hai. Unse pehle tum bata do.

## Poora solution

[[code-tabs]]
