## Idea

Har stall ke liye ek folder nahi bana sakte: agle saal number doosre honge. Isliye folder ka naam square brackets me likhte hain, aur us naam ka matlab hai "yahan jo bhi likha ho".

| Address | `params`, jab wo aa jaaye |
|---|---|
| `/stalls/7` | `{ id: "7" }` |
| `/stalls/007` | `{ id: "007" }` |
| `/stalls/abc` | `{ id: "abc" }` |

Brackets ka shabd tum chunte ho. Folder `[number]` hota to value `params.number` me milti.

## Kadam dar kadam

**1. Params ka intezaar karo.** Wo promise ban kar aate hain, isliye value `await` se nikalo:

```tsx
export default async function StallPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
```

**2. Text ko number banao.** Address text hota hai, aur `getStall` `===` se milata hai, jahan `"7"` aur `7` alag hain. `Number(id)` `"7"` ke liye bhi 7 deta hai aur `"007"` ke liye bhi. `"abc"` ke liye wo `NaN` deta hai, jo kisi ke barabar nahi hota, isliye koi stall nahi milta.

**3. Jo stall nahi hai, uske baare me pehle socho.** `getStall` `undefined` de sakta hai. Us case ka jawab do aur return karo. Uske baad TypeScript jaanta hai ki `stall` maujood hai.

**4. Stall ka apna data dikhao.** Number `stall.id` se lo, address se nahi.

Type likhne ka ek chhota tareeka bhi hai. Next.js use tumhare folders se banata hai, aur koi import nahi chahiye:

```tsx
export default async function StallPage({ params }: PageProps<"/stalls/[id]">) {
```

Isme folder ka naam galat ho to type error aata hai. Dono tareeke theek hain.

## Aam galtiyan

- **`await` nahi lagaya.** Net par purane jawab `{ params: { id: string } }` likhte hain aur `params.id` seedha padhte hain. Site build ho jaati hai, par promise me `id` hota hi nahi, isliye `undefined` milta hai aur stall kabhi nahi. Type sahi ho to TypeScript ye galti khud pakad leta hai.
- **Type `Promise<{ id: number }>`.** Ye bhi build ho jaata hai, par type kisi value ko nahi badalta: `id` ab bhi text hai, aur koi stall kabhi nahi milta.
- **Heading `id` se banayi.** Tab `/stalls/007` par "Stall 007" likha aata hai. Address me koi bhi kuch bhi likh sakta hai.
- **Sirf `stall?.name`, aur kuch nahi.** Question mark crash rok deta hai, par visitor "Stall undefined: undefined" padhta hai.

[[code-tabs]]
