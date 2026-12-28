## The idea

A complaint tells what a person saw, not where the fault is. So first make each complaint happen with one or two requests, then follow that request through the code, line by line. All four faults here are single lines that look harmless, and none of them shows when you only try the usual case.

## Step by step

**1. The workshop.** `GET /buses/workshop` answers `404`, although a route for it exists. Express tries its handlers from top to bottom, and `app.use("/buses", buses)` stands higher. In there `/:no` fits `workshop` too, looks for a bus of that name and answers. The fixed address must come first:

```js
app.get("/buses/workshop", showWorkshop);
app.use("/buses", buses);
```

**2. Farida's duty.** `res.status(409).json(...)` sends an answer. It does not end the function. The code went on and saved the duty, and only then failed at the second answer, which nobody saw. The log had it: `Cannot set headers after they are sent to the client`. One `return` ends it.

**3. Vinod's reading.** `store.saveReading(...)` gives a promise, and nobody waited for it. So the answer went out while the saving was still going on. When the promise was then rejected, no one was there to catch it, and Node stops the whole process for that. With `await`, the error belongs to the request again, and Express 5 hands it to the error function:

```js
res.json(await store.saveReading(bus.no, km));
```

**4. The manager's list.** `Object.assign(everything, req.query)` writes **into** `everything`, and that object is made once, when the server starts. After one request with `?shift=evening`, everybody has that filter. Make a new object for each request:

```js
const wanted = { ...everything, ...req.query };
```

## Common mistakes

- **Hiding the second answer** with `if (res.headersSent) return`. The log is quiet, and the refused duty is still saved.
- **`process.on("unhandledRejection")`** to keep the server alive. Vinod still reads that a wrong reading was saved.
- **Resetting the shift alone.** The filter for a bus stays on for the next person.
- **`next()` for every bus that is not found.** The workshop's screen works, but `GET /buses/9999` now says `No such address`.

At work, a linter finds the third fault before Monday: the rule `no-floating-promises` of typescript-eslint.

## The whole solution

[[code-tabs]]
