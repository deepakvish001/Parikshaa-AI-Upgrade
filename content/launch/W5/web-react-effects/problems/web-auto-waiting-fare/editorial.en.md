## The idea

A clock is outside React. Nobody clicks, and still the page must change. So something has to be started when the waiting begins and given up when it ends. That is the work of an effect: it starts the interval and hands back a function that stops it.

The hard part is what the interval remembers. The function you give it is made in one draw of the component, and it keeps the values of that draw for its whole life.

## Step by step

**1. Start it and give it up.**

```jsx
useEffect(() => {
  if (!waiting) return;
  const timer = setInterval(…, MINUTE);
  return () => clearInterval(timer);
}, [waiting, rate]);
```

React calls the clean-up before the effect runs again, and when the component goes away. So there is never more than one interval.

**2. Add to the newest bill.** The interval must not read `bill`, as it would see the old one. A setter can take a function, and React gives it the state as it is now:

```jsx
setBill((old) => ({ minutes: old.minutes + 1, charge: old.charge + rate }));
```

**3. Say what it depends on.** The effect reads `waiting` and `rate`, so both stand in the list. A tick on Night rate ends the old interval and starts one that knows the new rate. This also starts the minute afresh. Here the clock moves by whole minutes, so nothing is lost. On a real clock you would keep the time of the last full minute as well.

**4. New ride needs no effect.** It is a click, so it belongs in the handler: stop the waiting and set the bill to nothing.

## Common mistakes

- **`setBill({ minutes: bill.minutes + 1, … })`.** The interval remembers the first bill. Each minute it works out 0 + 1 again, and the page stays at `₹2`.
- **No clean-up.** Stop waiting changes the button, but the old interval lives on, and the charge grows. After the next start two of them add up, twice as fast.
- **`rate` left out of the list.** The interval keeps the day rate, and a tick in the middle of the wait does nothing.
- **New ride sets only the numbers.** The auto still waits, so the empty meter soon shows `₹2`.

## The whole solution

[[code-tabs]]
