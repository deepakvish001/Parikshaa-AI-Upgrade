## Idea

Is form me teen cheezein apni likhne ki jagah par pata nahi hoti: kaunsa event aayega, ref me kaunsa element hoga, aur pehla `null` baad me kya banega. TypeScript andaaza nahi lagata. Har ek ko ek baar bata do, baaki wo khud jaanchta hai.

## Kadam dar kadam

**1. Events.** `onChange={(event) => ...}` ke andar type jagah se pata chal jaata hai. Jis handler ka apna naam hai wo jagah milne se pehle likha jaata hai, isliye type khud batata hai:

```tsx
function onReading(event: ChangeEvent<HTMLInputElement>) {
```

Select ko `HTMLSelectElement` chahiye, form ko `SubmitEvent<HTMLFormElement>`. Dono `react` se import karo: browser ka bhi ek `SubmitEvent` hai, aur wo alag type hai.

**2. Do shapes wala result.** Bill me units aur amount hain, mana karne me wajah hai. Ek hi shape jisme sab optional ho, bina amount wala bill bhi aane degi.

```tsx
type Result =
  | { kind: "bill"; units: number; amount: number }
  | { kind: "refused"; why: string };
```

**3. State `null` ho sakti hai.** `useState(null)` me hamesha sirf `null` reh sakta hai. `useState<Result | null>(null)` batata hai ki baad me kya aayega.

**4. Ref khaali ho sakta hai.** React use tab bharta hai jab input page par hota hai. `useRef<HTMLInputElement>(null)` element ka naam deta hai, aur jab tak element nahi, `field.current?.focus()` kuch nahi karta.

**5. Pehle text dekho.** `Number("")` 0 hota hai. Isliye pehle text se poochho ki usme sirf digits hain ya nahi, number uske baad banao.

## Aam galtiyan

- **`!result.units`.** 0 units asli jawab hai: pakki rakam phir bhi deni hai.
- **Sirf `Number.isNaN` ka test.** Khaali field 0 ban jaata hai, aur naye meter ko, jo 0 se shuru hota hai, bill mil jaata hai.
- **Handler ke shuru me focus.** Tab bill bhi focus ko button se kheench leta hai.
- **`event: any`.** Error chala jaata hai, aur madad bhi: `event.target.valeu` bhi chal jaayega.

## Poora solution

[[code-tabs]]
