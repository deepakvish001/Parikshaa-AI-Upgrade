Sugar mill me sadak par laga ek scale ganne ki har trolley taulta hai. Display aur slip desk page par hain, par wo wahi dikhate hain jo scale ne page draw hote waqt kaha tha. **`weighbridge.tsx` ke hisson ko scale ke saath chalao.** Baaki files fixed hain. Ids aur texts waise hi rakho.

`scale.ts` tumhe `read()` deta hai, jo har baar naya object `{ kg, moving }` hai, aur `subscribe(listener)`. Ye har badlav ke baad `listener` chalata hai aur ise band karne wala function lautata hai.

- `#kg`, `#quintals` aur `#state` hamesha scale se milte hain: `6100 kg`, `61 quintals`, `moving`. State `moving`, `empty` (0 kg) ya `steady` hai.
- **Shuruaat se hi sahi.** Page khulte waqt scale kal ki dhool hata deta hai, shayad tumhare sunne se pehle. Tab display `0 kg` kehta hai, `40 kg` nahi.
- **Take the weight** sirf `steady` state me chalta hai, warna disabled hai. Har press `#slips` me ek line jodta hai: `Slip 1: 5860 kg`.
- **Put the display away** tumhare component ko page se hata deta hai. Tab scale `Listeners: 0` kehta hai. Wapas aane par wo abhi ka weight dikhata hai.

Type error ke saath Submit pass nahi hota.

**Example.** Ek trolley aati hai: `3200 kg`, `moving`. Load do baar settle hota hai: `5860 kg`, `58.6 quintals`, `steady`. Ab slip likhi ja sakti hai.
