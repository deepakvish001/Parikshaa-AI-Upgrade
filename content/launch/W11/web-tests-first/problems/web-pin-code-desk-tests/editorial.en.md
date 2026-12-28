## The way of thinking

A refusal is an answer too, and it needs a test like any other. But such a test has a trap: it is about something that must **happen**. If the error never comes, the test must notice that nothing came.

## An error that is thrown

Give `assert.throws` a **function**, so that it can make the call itself and catch the error:

```js
assert.throws(() => cleanPin("46200"), { code: "BAD_PIN" });
```

Without `() =>` the error flies out before `assert.throws` has begun. The second argument says which error you want. Without it any error will do, even a typing mistake inside the code.

## A promise that is rejected

```js
test("a pin code without a branch is refused", async () => {
  await assert.rejects(() => findBranch("781001"), { code: "NO_BRANCH" });
});
```

`assert.rejects` gives a promise itself. With `await`, the test waits for the verdict. For the good answers, `await` the branch first and then compare it.

## Tests that are always green

These look like tests, and can hardly fail:

```js
assert.ok(findBranch("462001"));

try {
  await findBranch("781001");
} catch (error) {
  assert.equal(error.code, "NO_BRANCH");
}
```

The first looks at the promise, not at the branch. A promise is an object, and every object is true. In the second, if nothing is thrown, the `catch` never runs, and the test ends in peace.

And `assert.rejects(…)` without `await`? The report says `ok` for that test. If the check fails later, Node 22 notices an error that nobody caught, and ends the program with exit code `1`. You are saved, but the report still counts `fail 0` and only adds a note. Write the `await`.

**The cure:** see each new test red once. Expect a wrong `code` for a moment. If the test stays green, it tests nothing.

## Common mistakes

- **Any error counts.** Without `{ code: … }` the test is green when an unknown pin code is refused as `"BAD_PIN"`.
- **Comparing the message.** Words get corrected and translated. Hold what is promised, the `code`, and nothing else.
- **One wrong text for all.** Too short, too long, a letter and a `0` in front are four ways to be wrong.

## The whole solution

[[code-tabs]]
