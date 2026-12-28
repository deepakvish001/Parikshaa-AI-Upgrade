## Idea

Table ko phir se dekho: dono columns ek doosre ka ulta hain. Ye ittefaq nahi hai. Request me **purana app** likhta hai aur **naya server** padhta hai. Response me **naya server** likhta hai aur **purana app** padhta hai. Yaani sawaal ek hi hai: *kya padhne wala wo sab samajh sakta hai jo likhne wala bhej sakta hai?* Ise ek baar likhte hain aur dono taraf badal dete hain.

## Ek-ek kadam

**1. `faults` shape ke saath chalta hai**, jawab ke saath nahi. Object me wo har naam wale field ko dekhta hai: gayab aur `required` ho to fault, gayab aur `required` na ho to theek, maujood ho to andar jaao. List me wo har item ke andar jaata hai. Shape jiska naam nahi leta usse kabhi mulaqat hi nahi hoti, isliye wo kabhi fault nahi banta.

**2. Value ka type.** `typeof null` `"object"` hai, aur `typeof []` bhi. Compare karne se pehle dono ko apna naam do:

```js
if (value === null) return "null";
if (Array.isArray(value)) return "array";
```

**3. Dono dishaon ke liye ek hi comparison.** `misfits(sent, read, place)` batata hai ki padhne wala likhne wale ko kahan nahi samajhta:

```js
...misfits(before.request, after.request, "request"),
...misfits(after.response, before.response, "response"),
```

Andar wo phir usi ke saath chalta hai jo **padha** jaata hai. Padhne wale ko aisa field chahiye jiska likhne wala vaada nahi karta: tootega. Padhne wala kuch hi values jaanta hai aur likhne wala aur bhi bhej sakta hai: tootega.

**4. Dono jawab.** Office `fare` ko text me rakhta hai, jaise kai purani tables me hota hai, aur notice na ho to `notice` `null` hota hai. File ek integer ka vaada karti hai, aur ek aise field ka jo ya to text hai ya hai hi nahi. Theek jawab ko karte hain, file ko nahi: apps file dekh kar likhe gaye the.

## Aam galtiyan

- **Dono taraf ek hi niyam.** "Field gaya to app tootega" jawab ke liye sach hai. Server kisi field ko padhna band kar de to kisi ka nuksaan nahi.
- **Sirf `typeof`.** List object ban kar nikal jaati hai, aur `null` par agli line crash hoti hai.
- **List ka sirf pehla item.** Galti doosri bus me hoti hai, aur demo ke din hi dikhti hai.
- **`enum` ko chhoti baat samajhna.** Jawab me nayi value sabse chupchaap todne wala badlaav hai: app ke paas uske liye na picture hai na word.

Kaam par aisi file OpenAPI me likhi jaati hai, jiske shapes hamare jaise hi dikhte hain, aur har merge se pehle ek tool purani file ko nayi se compare karta hai. Ab aap jaante hain ki wo kya dhoondhta hai.

## Poora solution

[[code-tabs]]
