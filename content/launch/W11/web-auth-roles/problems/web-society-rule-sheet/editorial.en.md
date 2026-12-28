## The idea

Every list of rules has holes. Somebody adds a route and forgets its rule, or writes one wrongly. The question is what happens **in the hole**. The old code ended with `return true`, so every forgotten door stood open, and nobody noticed. Turn it round: the answer is no, unless a rule says yes. Now a forgotten door is shut. The first person who needs it complains, and the mistake is found the same day. This is called deny by default.

## Step by step

**1. One sheet, read once.** The rules are data, so the code only reads them:

```js
const rules = JSON.parse(readFileSync("rules.json", "utf8"));
```

The office can read the whole sheet at a glance. Rules spread over ten routes cannot be checked by anybody.

**2. Is it really on the sheet?** An object from JSON also answers to names that nobody wrote: `rules["constructor"]` is a function. `Object.hasOwn(rules, action)` asks for the sheet's own names alone. A `Map` made from the entries does the same.

**3. Two ways to yes.** The rule is `"public"`, or it is a list and the person's role is in it. Ask `Array.isArray` too: `"secretary".includes("secretary")` is true for a text, so a rule written wrongly would open. When a rule makes no sense, the door stays shut.

**4. The guard.** First `may`, so that a public door needs no login. After a no, choose the words: `401` for a stranger, `403` for somebody we know.

## What an attacker tries

They read the page's code, find addresses that no button uses, and call each of them. New and forgotten routes are the prize. They also send odd names, hoping for a crash or a yes.

## Common mistakes

- **"The secretary may do everything"**, written in the code. Then the sheet is no longer true, and one stolen login opens every door.
- **Rules copied into the code.** The sheet changes, the copy does not.
- **Trusting `GET /may/…` for safety.** It only helps the page to hide buttons. The guard decides.

At work the sheet is often a table in a database, or a package such as `casbin`. A real server also logs every refusal, and a test goes through all routes and reports those without a rule.

## The whole solution

[[code-tabs]]
