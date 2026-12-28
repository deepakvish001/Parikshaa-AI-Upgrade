Joshi Sir 24 students ki roll call lete hain. Har tap aur har letter saari 24 rows phir se draw karta hai. Upar ki patti unhe `Rows drawn` me ginti hai. **`roll-call.tsx` badlo taaki sirf wahi rows draw hon jo badalti hain.** Baaki files fixed hain.

- **Ek tap** Present, Late ya Absent par ek hi row draw karta hai: usi student ki.
- **Remark** likhte waqt koi row draw nahi hoti.
- **Rest present** sirf un students ki rows draw karta hai jinhe wo mark deta hai.
- **Find a student** aisi koi row draw nahi karta jo page par pehle se hai aur wahin rehti hai.

Baaki sab abhi jaisa hi chalta hai:

- Tap mark deta hai, ya use badalta hai. Usi mark par phir tap use hata deta hai. Baaki students ke marks rehte hain.
- **Rest present** har us student ko Present deta hai jiska koi mark nahi, unhe bhi jo search me chhupe hain.
- `#totals` saare 24 ko ginta hai, aur `#slip` remark dikhata hai ya `No remark yet`.
- Search letters ko naam me kahin bhi dhoondhta hai, chhote hon ya capital; kinaare ke spaces nahi gine jaate. Koi na mile to `#nobody` kehta hai `No student with this name`.

Texts, labels, classes aur ids waise hi rakho. Type error ke saath Submit pass nahi hota.

**Example.** **Count from here** dabao, phir Aarti Kale ke liye Present aur Kabir Sen ke liye Late. `#totals` kehta hai `Present 1, late 1, absent 0, not marked 22`, aur patti kehti hai `Rows drawn: 2`.
