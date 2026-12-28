Gopal's lassi corner sells three sizes and three tastes. The page asks `₹0` for a medium glass, and no error says why. **Correct `sizes.ts`**; the other files are fixed.

`Size` is `string` now, so any word at all is fine, a misspelt one too. A type can also be a choice from a few words. The bar `|` means "or":

```ts
type Light = "red" | "amber" | "green";
```

1. Make `Size` a choice of `small`, `medium` and `large`, and `Taste` a choice of `plain`, `sweet` and `salted`.
2. TypeScript now finds three slips in the functions. Correct each one.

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

`promise.ts` only asks the compiler whether your types are right; nothing in it runs. Do not use `any`, `as` or a `@ts-` comment in `sizes.ts`.

**Example.** The page opens on a medium salted lassi: `₹45` and `On top: roasted cumin`.
