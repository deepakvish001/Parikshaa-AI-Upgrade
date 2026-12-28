## The idea

A prop that the parent leaves out arrives as `undefined`, and React draws nothing for it. That is why Thomas had an empty line and a lonely ₹ sign. A default fills the gap, and JavaScript has a place for it: the brackets of the function.

## Step by step

**1. Take the props apart.** The function still gets one object. The braces in its brackets pull three names out of it:

```jsx
export default function RepairTag({ owner, work, charge }) {
```

Now `{owner}` is enough in the JSX, without `props.`. And the first line tells every reader what this component takes.

**2. Give two of them a default.**

```jsx
export default function RepairTag({ owner, work = "General service", charge = 80 }) {
```

A default is used only when the value is `undefined`, so only when the prop is not there. If Bittu writes `charge={40}`, 40 stays. If he writes `charge={0}`, 0 stays.

`owner` gets no default, because every cycle has one.

You can also write `props.charge ?? 80` in the JSX. `??` steps in for `undefined` and `null`, and lets 0 through.

## Common mistakes

- **`charge || 80`.** Today everything looks right. Then Tomorrow comes, and Sunita has to pay ₹80 for a free repair. `||` steps in for everything that counts as false, and 0 does.
- **No braces in the brackets.** `RepairTag(owner, work, charge)` asks for three arguments, but React gives one object. The object lands in `owner`, React cannot draw an object, and the page stays empty.
- **Only the charge has a default.** Devika's charge is there and her work is missing. Look at each prop by itself.
- **`charge = 0` as the default.** Then a forgotten charge looks like a free repair, and Bittu loses ₹80 each time.

## The whole solution

[[code-tabs]]
