Ek tour office apne trips aur rooms cards me dikhata hai. Page, `tours.jsx`, `Package` cards ko `PackageGroup` ke andar rakhta hai; kuch aur gehre hain, heading wale ek box me. **`package-group.jsx` aur `package.jsx` likho** taaki har group ek choice ho. Baaki files fixed hain.

`group-context.js` tumhe `GroupContext` deta hai. `<GroupContext value={…}>` apne andar ke har part ko ek value deta hai, chahe wo kitna bhi gehra ho, aur `useContext(GroupContext)` use wahan padhta hai.

- **Group** ka role `radiogroup` hai, aur naam uska `label`. **Package** me ek radio hai, jiska naam sirf uska `title` hai, aur `hint` us se `aria-describedby` se juda hai.
- **Choice page ki hai.** Jis package ki value group ki `value` hai wo checked hai, aur uske card par class `chosen` hai. Nayi choice `onChange` ko package ki `value` ke saath call karti hai. Page mana bhi kar sakta hai.
- **Card par kahin bhi click** use chunta hai. `disabled` package ka radio disabled hai, card par class `off` hai, aur use chuna nahi ja sakta.
- **Keys:** neeche aur upar ki arrow agla aur pichhla package chunti hain, siron par ghoom jaati hain aur disabled ko chhod deti hain. Tab har group me ek hi baar rukta hai, chune hue package par.
- **Do groups** ek doosre ko kabhi nahi chhedte, chahe dono me ek hi `value` ho. Koi id do baar nahi aati.

Cards ki classes waise hi rakho.

**Example.** Tea hills of Munnar par click karo: plan kehta hai `Tea hills of Munnar, Plain room`. Start again: `Ooty by toy train, Plain room`.
