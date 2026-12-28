## The idea

What comes in an address is **text**, and turning text into a number throws knowledge away. After `Number("1e2")` you hold 100 and can no longer see how it was written; after `Number("")` you hold 0. So **judge the text first, and turn it into a number only when it is good**.

Why refuse at all, and not repair? A quiet repair hides the caller's bug. The app that asked for page -1 went on for days, because the answer looked like an answer.

## Step by step

**1. Was it sent?** Only `undefined` means "not sent", and only then does the default count. An empty text was sent.

**2. Once?** Express gives a list for a name that comes twice. `typeof sent !== "string"` catches it before anything else touches it.

**3. Only digits?** One small pattern answers for `-1`, `2.5`, `abc`, `1e2`, a space and the empty text together:

```js
if (!/^[0-9]+$/.test(sent)) return { problem: "Use the digits 0 to 9 only" };
```

`^` and `$` matter: without them `3rd` holds a digit and passes.

**4. Inside the borders?** Now `Number(sent)` is safe, and two comparisons are left: under 1, and over the top.

**5. Collect, then answer.** The function gives a value or a problem, and never answers by itself. So the route can look at both names before it speaks, and a caller mends both mistakes at once.

## Common mistakes

- **`parseInt`.** It reads until the first odd sign and is content: `2.5` is 2, `3rd` is 3.
- **`Number(page) || 1`.** Every bad text becomes page 1, and nobody hears of it.
- **`if (!sent)`.** It throws the empty text in with "not sent".

At work a schema library such as `zod` often does this. The questions, and their order, are the same.

## The whole solution

[[code-tabs]]
