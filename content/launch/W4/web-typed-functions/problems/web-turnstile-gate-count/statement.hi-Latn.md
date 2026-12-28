District kabaddi final me har stand par ek turnstile hai jisme do buttons hain, andar aur bahar. Abhi koi button dabao: ginti nahi hoti, aur console me error aata hai.

`main.ts` gate se methods nikaal kar aage de deta hai: `onPress(button, north.enter)`. Baad me `onPress` us function ko akela bulata hai, dot se pehle koi gate nahi hota. Uska type yahi kehta hai: `(this: void) => void`.

**`gate.ts` ko aise likho ki teeno methods aage diye jaane par bhi chalein.** Baaki files fixed hain. `makeGate(places)` ek stand ka gate deta hai:

- `enter()`: ek aadmi andar jaata hai. Stand bhara ho to koi andar nahi jaata aur lautaye gaye logon me ek badh jaata hai.
- `leave()`: ek aadmi bahar aata hai. Andar koi na ho to kuch nahi badalta.
- `status()`: ek text, jaise `2 of 3 inside, 0 turned away`.

Har gate ki apni ginti hai. `0` places wala stand hamesha bhara hua hai.

`rules.ts` me aisi lines hain jo types ko rokni chahiye, har ek `@ts-expect-error` ke neeche. Tumhare types kisi ko jaane dein to wahi line error ban jaati hai, aur Submit pass nahi hota. `gate.ts` me `any` ya `as` mat lagao.

**Example.** North stand me 3 places hain. **North in** chaar baar dabao: `3 of 3 inside, 1 turned away`. South stand par ab bhi `0 of 2 inside, 0 turned away` hai.
