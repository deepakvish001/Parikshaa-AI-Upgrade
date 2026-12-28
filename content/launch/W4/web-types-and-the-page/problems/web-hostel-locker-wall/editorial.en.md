## The idea

The wall has one listener for every locker, also for those that arrive later: a click on a button travels up to the wall. The price of this comfort is that `event.target` may be anything inside the wall, so its type is only `EventTarget | null`. And what a locker carries in `data-…` is always text, or not there at all: `string | undefined`.

## Step by step

**1. From the target to the locker.**

```ts
if (!(event.target instanceof Element)) return;
const button = event.target.closest(".locker");
if (!(button instanceof HTMLElement)) return;
```

The first line gives you `closest`. It starts at the element that was hit and looks outwards, so the number, the rent and the button all lead to the same locker. In a gap it gives `null`, and `null instanceof HTMLElement` is false: one test covers both that and the type. Only an `HTMLElement` has `dataset`; a plain `Element` does not.

**2. Out of text, at once.** `Number(button.dataset.number)` is a number from here on. A free locker has no `data-rent`, and `Number(undefined)` is `NaN`. No type error tells you so, because `Number` takes anything. `?? 0` gives the missing rent a value.

**3. Remember and draw.** A `Map` from number to locker remembers what is picked. `delete` says whether there was something to delete, so one line both lets go and picks. The answer is sorted with `a.number - b.number`.

## Common mistakes

- **`if (!number) return;`** Meant for a missing number, but it throws out locker 0 as well. Compare with `undefined`, before you turn the text into a number.
- **A bare `sort()`.** It compares as text even when the array holds numbers: `10` comes before `9`.
- **A listener on each locker.** Lockers 100 and 101 did not exist when the loop ran.
- **`as HTMLElement`.** It asks nothing. In the gap the value is `null` while its type says that a locker is there, and nobody warns you if the test after it is left out.

## The whole solution

[[code-tabs]]
