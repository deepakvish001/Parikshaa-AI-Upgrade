## Idea

Sirf React ho to kuch aisa chahiye jo address dekhe aur component chune. Next.js ye kaam tumhare **folders** se karta hai. Addresses ki koi table nahi likhni padti: file ki jagah hi address hai.

| File | Address |
|---|---|
| `app/page.tsx` | `/` |
| `app/timings/page.tsx` | `/timings` |
| `app/halls/silk/page.tsx` | `/halls/silk` |

Sirf `page.tsx` naam se page khulta hai. Jis folder me wo nahi hai, wo bas raaste ka ek kadam hai. Isliye `/halls` par "not found" aata hai, jabki `/halls/silk` chalta hai.

## Kadam dar kadam

**1. Timings.** File pehle se hai, isliye ye seedha React hai: ek heading aur ek list.

**2. Silk hall.** Address me do hisse hain, yaani do folders, ek ke andar ek: `halls`, phir `silk`. Page andar wale folder me jaata hai.

```tsx
export default function SilkHallPage() {
  return (
    <main>
      <h1>Silk hall</h1>
      <p>Banarasi, Kanchipuram and Chanderi sarees at 14 stalls.</p>
    </main>
  );
}
```

Function ka naam tumhari marzi ka hai. File jo cheez **default** export karti hai, Next.js wahi leta hai aur page par rakhta hai.

Menu tumne yahan nahi likha, phir bhi wo dikhta hai. Wo `app/layout.tsx` se aata hai, jo har page ke chaaron taraf rehta hai. Agla problem usi file ka hai.

## Aam galtiyan

- **`app/halls/silk.tsx`.** `page.tsx` ke alawa kisi bhi naam ki file se address nahi banta. Aage ye kaam aata hai: doosre components page ke paas hi rakhe ja sakte hain.
- **`app/silk/page.tsx`.** Ye `/silk` ka page hai. Address me `halls` folder chhoot gaya.
- **`default` ke bina `export function`.** Site build nahi hoti, kyunki Next.js ko page me koi component nahi milta.
- **Ek extra `app/halls/page.tsx`.** Bahar wale folder ko apna page nahi chahiye. Wo hoga to `/halls` bhi khul jaayega.

[[code-tabs]]
