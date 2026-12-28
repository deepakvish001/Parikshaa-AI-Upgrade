`data.ts` ka `Member` badal gaya hai: flat ab text hai, aur vehicles gine jaate hain. `member.ts` me ab bhi haath se likhi purani shapes hain, isliye board par `NaN` aata hai aur ek label `undefined` kehta hai. **`member.ts` theek karo.** Baaki files fixed hain.

Types `Member` se lo: `number`, `owner` aur `tenant` shabd `member.ts` me nahi aane chahiye.

- `MemberCard` me `name`, `flat` aur `stays` hain, aur kuch nahi.
- `Change` wo hai jo edit ho sakta hai: `id` ke alawa koi bhi field, aur har ek chhodi ja sakti hai.
- `EditForm` me wahi fields hain, par koi chhooti hui nahi.
- `labels` me change ki har field ka text hai; `vehicles` ka `Vehicles` hai.
- `board(members, stays)` un logon ke cards deta hai jo waise rehte hain. Card me jo bhi ho, page **sab** chhaapta hai.
- `applyChange(member, change)` naya member deta hai; purana waisa hi rehta hai. Jo field nahi hai ya `undefined` hai, wo pehle jaisi rehti hai. Khaali note aur `0` vehicles asli values hain. `id` **kabhi** nahi badalti, chahe office ka paper chalte waqt apni ek le aaye.

`rules.ts` me aisi lines hain jo mana honi chahiye, har ek `@ts-expect-error` ke neeche. Koi nikal gayi to wo comment khud error hai, aur Submit pass nahi hota. `any` ya `as` mat lagao.

**Example.** Office ka paper Thomas Varghese ko 1 vehicle ke saath `B-305` me bhejta hai. Wo ab bhi `M-2` hai, aur uska note bhi wahin hai.
