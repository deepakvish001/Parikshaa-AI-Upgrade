## The idea

Three small rules, and each has a trap: **what may stand in `url`**, since we send strangers there; **the count**, when many come at once; and **the limit**, which is about any 60 seconds and not about the minute on the clock. For the count there are two good ways: let changes go one after another, or keep the links in memory, where adding 1 has no wait in the middle. This server is the only one that writes the file, so memory is right here.

## Step by step

**1. The address.** `new URL()` alone is not enough: `javascript:alert(1)` is a valid URL too. Look at the protocol after reading:

```js
URL.canParse(text) && ["http:", "https:"].includes(new URL(text).protocol)
```

**2. The count.** `link.visits += 1` runs in one go. Nothing else can come between, as long as there is no `await` inside. Then the answer waits for the save, so a visit that was answered is on the disk.

**3. The saves.** Twenty visitors do not need twenty saves. One save runs, and all who change something in that time share the next one:

```js
waiting ??= running.catch(() => {}).then(() => {
  waiting = null;
  running = save([...byCode.values()]);
  return running;
});
```

**4. The limit.** Keep the times of each key's last requests and throw away those older than 60 seconds. If 5 are left, the oldest of them says when there is room again, and that is `Retry-After`. Looking and writing down happen without an `await`, so 8 requests at once cannot all slip through. The limit stands before `express.json()`: a broken body counts too.

**5. The address of the page.** `302` and not `301`: a browser may keep a `301` for good, go straight to the page next time, and we would never see that visit.

## Common mistakes

- **Load, add 1, save** in each request. All 20 visitors read the same old number.
- **A count that starts anew each minute.** 1 request at the start, 4 at second 50, 5 more at second 60: that is 9 in a few seconds.
- **`url.startsWith("http")`.** Then `https://` with nothing after it is accepted.
- **Counting in memory and saving later, or never.** The first restart takes the visits away.

At work the limit often comes from the package `express-rate-limit`, with its numbers in Redis when there are several servers. Old keys must also be cleared from time to time; our `Map` never forgets one.

## The whole solution

[[code-tabs]]
