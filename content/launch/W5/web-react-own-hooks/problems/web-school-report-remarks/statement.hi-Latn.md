Ek teacher reports ke remarks likhte hain. Draft ko khud save hona chahiye, par hota nahi. **Hook `useDraft` ko `use-draft.ts` me likho.** Baaki files fixed hain. Wahan do hooks pehle se chalte hain:

- `useSettled(value, ms)` `value` lautata hai, par nayi tabhi jab wo `ms` milliseconds tak na badli ho.
- `useLeaving(job)` component ke jaane par sabse naya `job` bulata hai.

`const { text, setText, status } = useDraft(saved, save)`

- `saved` wo remark hai jo office ke paas hai. `save(remark)` ek bhejta hai, aur phir `saved` wahi remark hai.
- `text` `saved` se shuru hota hai, aur `setText` use badalta hai.
- `status` `Saved` hai jab tak `text` aur `saved` ek jaise hain, warna `Not saved yet`.
- **Aakhri badlaav ke 1 second baad** text save hota hai, ek baar.
- **Component us se pehle jaaye** (doosra pupil, ya page band) to text turant save hota hai, ek baar.
- Jo text `saved` jaisa hai wo kabhi nahi jaata: na shuru me, na jaate waqt, na second ke andar us par lautkar.

**Page ki ghadi ruki hai.** Uske buttons use aage badhate hain, aur `setTimeout` uske saath chalta hai. **School office** har save dikhata hai.

**Example.** Asha ke liye `Reads well` likho: `Not saved yet`. 1 second later dabao: office ke paas `Asha: Reads well` hai, aur status `Saved`.
