## The idea

It is tempting to keep the day and the stage in two variables **and** in the address. Then two places must agree, and Back changes only one of them. Keep the choice in **one place: the address**. The buttons only write it. One function reads it and shows the programme. Links, Back and Forward then work with no code of their own.

## Step by step

**1. Read the hash, and doubt it.** Anyone can type an address. `URLSearchParams` takes the text apart, in any order:

```js
const parts = new URLSearchParams(location.hash.slice(1));
const day = parts.get("day");
const stage = parts.get("stage");
return {
  day: DAYS.includes(day) ? day : "1",
  stage: STAGES.includes(stage) ? stage : "lawn",
};
```

Each part has its own default, so `#day=7&stage=hall` still opens the hall. With no hash at all, both parts are `null` and both defaults come.

**2. Show at two moments.** `hashchange` comes after every change, but not when the page opens:

```js
window.addEventListener("hashchange", show);
show();
```

**3. The buttons only write.** Setting `location.hash` adds a step to the history and sends `hashchange`, and that does the showing:

```js
function choose(change) {
  const now = readHash();
  const next = { ...now, ...change };
  if (next.day === now.day && next.stage === now.stage) return;
  location.hash = `day=${next.day}&stage=${next.stage}`;
}
```

The comparison matters on the first visit. There is no hash yet, but day 1 on the lawn is shown. Without it, pressing Day 1 would write `#day=1&stage=lawn`, a new step that looks the same.

## Common mistakes

- **`history.replaceState`.** The address is right, but the old one is overwritten, so Back has nothing to go to.
- **Only listening for `hashchange`.** Everything works by hand, and the link sent to a friend opens day 1.
- **Resetting both parts for one mistake.** A wrong day is no reason to forget the hall.
- **`history.pushState` with no more thought.** It can work, but it sends no `hashchange`: you must show the programme yourself, and it adds a step even for the same address.

## The whole solution

[[code-tabs]]
