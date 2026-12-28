## Idea

Address doosre log likhte hain: koi dost, purana bookmark, search engine. Isliye wahi key ek baar, do baar, khaali ya bilkul nahi aa sakti hai. Next.js tumhe wahi deta hai jo wahan hai:

| Address | `searchParams` me `fibre` |
|---|---|
| `/cloths` | `undefined` |
| `/cloths?fibre=silk` | `"silk"` |
| `/cloths?fibre=silk&fibre=wool` | `["silk", "wool"]` |
| `/cloths?fibre=` | `""` |

Baaki page ke liye chaar roop bahut zyada hain. Pehle unka **ek roop** banao, yaani list, phir aage sab aasaan hai.

## Kadam dar kadam

**1. Type imaandaari se likho**: `Promise<{ fibre?: string | string[] }>`. Tab TypeScript un roopon ki yaad dilata hai jo tum bhool jaate ho. `PageProps<"/cloths">` me har key ka yahi type hai.

**2. Use list banao.**

```tsx
function toList(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.filter((item) => item !== "");
}
```

**3. Filter karo.** Khaali list ka matlab "sab kuch". Warna wo kapde rakho jinka fibre list me hai.

**4. Links par nishaan** usi list se lagao, taaki kapdon ki list aur menu kabhi alag baat na kahein.

Ye page address padhta hai, isliye Next.js use har request par naya banata hai, build ke waqt nahi. Filter ko browser me koi script nahi chahiye: har choice ek link hai. Isiliye use bhej sakte hain, save kar sakte hain aur naye tab me khol sakte hain.

## Aam galtiyan

- **Kachchi value par `fibre.includes(cloth.fibre)`.** `includes` text me bhi hota hai aur list me bhi, isliye TypeScript khush hai. Par text me wo **tukda** dhoondhta hai: `"tussar-silk"` me `"silk"` hai, aur silk sarees ghus aati hain. Do fibres ke saath wo chalta hai, kyunki tab wo list hai.
- **Sirf pehli value.** List ka `fibre[0]` doosre fibre ko bhool jaata hai.
- **Khaali value rakh li.** `?fibre=` aise form se aata hai jisme kisi ne kuch nahi chuna. Kisi kapde ka fibre `""` nahi hai, isliye page khaali hai.

[[code-tabs]]
