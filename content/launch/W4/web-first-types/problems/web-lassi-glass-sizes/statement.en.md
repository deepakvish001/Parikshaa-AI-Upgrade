**Correct `sizes.ts`: give size and taste literal union types and fix the slips they reveal.** The page asks `₹0` for a medium glass, with no error. Other files are fixed.

`Size` is `string` now, so even a misspelt word is fine. A literal union allows only a few words; `|` means "or":

```ts
type Light = "red" | "amber" | "green";
```

1. Make `Size` a choice of `small`, `medium` and `large`, and `Taste` a choice of `plain`, `sweet` and `salted`.
2. Correct the three slips TypeScript then finds.

| Size | Price |
|---|---|
| `small` | 30 |
| `medium` | 45 |
| `large` | 60 |

| Taste | On top |
|---|---|
| `plain` | `nothing` |
| `sweet` | `malai` |
| `salted` | `roasted cumin` |

The button **One size bigger** uses `bigger`: small becomes medium, medium becomes large, and large stays large.

`promise.ts` only asks the compiler whether your types are right; Do not use `any`, `as` or a `@ts-` comment in `sizes.ts`.

**Example.** The page opens on a medium salted lassi: `₹45` and `On top: roasted cumin`.
