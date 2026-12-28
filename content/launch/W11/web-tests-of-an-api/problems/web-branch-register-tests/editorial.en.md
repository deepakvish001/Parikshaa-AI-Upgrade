## The way of thinking

A test says: "from this beginning, this request gives that answer". The given tests never chose their beginning. They took whatever lay in `data`: three branches in the first run, and what the first run left in the second. So they need today's branches, they need each other, and they write into the office's own register.

A test should bring its own beginning. For code that keeps files, that is an empty folder. For code with a database, it is a **test database**: the same kind as the real one, but another name, and empty.

## A folder for each test

```js
beforeEach(async () => {
  folder = await mkdtemp(join(tmpdir(), "branches-"));
});

afterEach(() => rm(folder, { recursive: true }));
```

`mkdtemp` makes a new folder and adds a few letters to the name you give, so two runs at the same time do not meet. `afterEach` also runs after a red test. Tidying up on the last line of the test itself is not enough: a failed `assert` never gets there.

This works because `openRegister` is **told** which folder to use. If `"data"` stood inside `register.js`, no test could keep away from it.

## Is it really written down?

While the app runs, it answers from memory. A register that never saves gives the same answers all day, and is empty the next morning. To see that, open it again on the same folder and ask the second app:

```js
const today = await openOffice(t);
assert.deepEqual(await today.list(), ["NGP-8 Umred"]);
```

Deleting needs this too. If only the adding is saved, a deleted branch is back the next day.

## Common mistakes

- **One new folder for the whole file.** `data` is safe, but the second test still begins with what the first one left. Take the first test out, and others turn red.
- **Working in `data` and tidying up.** It goes well until a test fails halfway, or the office opens one more branch.
- **Adding in the right order.** `NGP-3`, then `NGP-7`: a list in the order of adding looks sorted as well. Add them in a muddled order, and do not sort before you compare.

## The whole solution

[[code-tabs]]
