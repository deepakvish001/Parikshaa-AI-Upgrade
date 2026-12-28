Sunita Tailors dupatte par lace ka border lagati hai. 5 metre, ₹50 ke rate se, silai ke saath `₹310` hona chahiye, par page `₹250.0060` kehta hai. **`bill.ts` ke dono functions ke types likho, phir wo line theek karo jo compiler dikhaye.**

Function bata sakta hai ki andar kya jaata hai aur bahar kya aata hai:

```ts
function area(w: number, h: number): number {
  return w * h;
}
```

Har parameter ka type uske colon ke baad hai. Bracket ke baad wala aakhri `: number` result ka type hai.

| Function | Andar jaata hai | Bahar aata hai |
|---|---|---|
| `cost` | `metres` aur `rate`, dono `number` | ek `number`: lace ka daam, sabse paas ke poore rupaye tak round |
| `line` | `name`, ek `string`, aur `metres`, ek `number` | ek `string`, jaise abhi hai |

Jis rakam ke ant me theek 50 paise hon wo upar jaati hai: 112.50 ban jaata hai `113`.

Pehla error hai `Parameter 'metres' implicitly has an 'any' type`. Matlab: kisi ne nahi bataya ki `metres` kya hai, isliye kuch bhi aa sakta hai.

`bill.ts` me `any`, `as` ya `@ts-` comment mat lagao. File `promise.ts` compiler ko sirf ye batati hai ki page ko kaunse types chahiye.

**Example.** Marigold gold ke 2.5 metre, ₹45 ke rate se, `₹113` ke hain, aur ₹60 silai jod kar total `₹173` hai.
