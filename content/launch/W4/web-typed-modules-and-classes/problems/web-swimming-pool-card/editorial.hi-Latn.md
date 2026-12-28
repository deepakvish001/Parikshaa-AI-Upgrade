## Idea

Class tab kaam ki hai jab wo kisi badalti cheez ko sambhaale. Card do baatein rakhta hai, kitne visits kharide aur kitne istemaal hue, aur kisi aur ko unhe chhoone nahi deta. Baaki sab inhi do se nikalta hai, isliye wo kabhi inse alag baat nahi bol sakta.

## Kadam dar kadam

**1. Errors padho.** Wo `promise.ts` me hain: `Type '"ok"' is not assignable to type '"left can be changed from outside"'`. Doosra text batata hai ki galat kya hai. Starter me har field public hai, isliye `card.left = 99` kahin bhi chal jaata.

**2. Do private baatein.** Constructor ke shabd fields banate hain aur unhe bhar bhi dete hain:

```ts
constructor(
  readonly holder: string,
  private bought: number,
  private spent: number,
) {}
```

**3. Baaki ke liye getters.** Bina `set` ka `get` padha ja sakta hai, set kabhi nahi. Value usi pal nikalti hai jab tum padhte ho.

```ts
get left(): number {
  return this.bought - this.spent;
}
```

**4. Pehle mana karo.** `use()` aur `topUp()` kuch badalne se pehle jaanchte hain, aur `true` ya `false` se batate hain ki kya hua. Page apne buttons band kar deta hai, par do visits bache hon tab bhi teen logon ka group teen baar maang sakta hai.

**5. `static fromText`.** Ye class ka hai, kisi ek card ka nahi, kyunki card to abhi bana hi nahi. Constructor hamesha object deta hai; `static` function `null` bhi de sakta hai.

## Aam galtiyan

- **`left` ko field banana.** Constructor me ek baar set hua, aur pehle visit ke baad hi galat.
- **`Number("")`.** Ye `0` hai, isliye gaayab number asli jaisa dikhta hai. Text me digits jaancho.
- **Sirf `visits > 0`.** Tab `2.5` visits bhi bik jaate hain.
- **Ye sochna ki `private` page chalte waqt bhi chhupata hai.** Use sirf compiler maanta hai. `#spent` chalte page par bhi band rehta hai.

## Poora solution

[[code-tabs]]
