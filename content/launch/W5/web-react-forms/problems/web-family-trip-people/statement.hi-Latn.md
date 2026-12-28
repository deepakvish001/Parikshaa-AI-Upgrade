Parivaar ka ek hissa Puri train se jaata hai, doosra bus se. Page `PeopleGroup` ko do baar dikhata hai, par har ek me ek hi insaan hai aur labels kuch nahi karte. **`people-group.jsx` me ise chalao.** Baaki files fixed hain. Classes, texts aur buttons ke naam waise hi rakho.

- Har group ek khaali insaan se shuru hota hai. **Add a person** ant me ek aur jodta hai.
- Har insaan ek group hai jiska naam `Person 1`, `Person 2` waghairah hai, aur usme ek text field **Name** aur ek number field **Age** hai.
- **Har label apne hi field ka hai.** Us par click karne se focus wahin jaata hai. Koi id page par do baar nahi hai.
- **Remove** ka naam `Remove person 2` hai. Baaki logon ka likha hua rehta hai, aur numbers khisak jaate hain: person 3 ab person 2 hai.
- Line `.count` kehti hai `1 person`, `2 people`, ya `Nobody yet`.
- Ek group doosre ko kabhi nahi badalta.
- **Focus.** Add ke baad wo naye insaan ke Name me hai. Remove ke baad usi group ke Add a person par. Page khulne par kisi field me focus nahi hai.

**Example.** Train me Asha likho, Bittu jodo, Chitra jodo. Person 2 ko hatao: Asha aur Chitra bachte hain, aur line kehti hai `2 people`.
