## The idea

Three variables with two values each make eight combinations, and this page has a meaning for only four. The other four are the bugs: a report beside an error, a report beside "Loading". Do not guard against them one by one. Choose a type in which they cannot be written.

## Step by step

**1. Read the first error.** `'chosen' is possibly 'null'` stands at the "Loading" text. You know that something was chosen while the page is loading. The variables do not say so.

**2. Name the screens, and give each one what it has.**

```ts
type Screen =
  | { step: "empty" }
  | { step: "loading"; test: Test }
  | { step: "failed"; test: Test }
  | { step: "open"; test: Test; report: Report };
```

`report` exists in one place. Going from open to loading drops the old report by itself: nobody has to remember `report = null`.

**3. One door.** `show(next)` sets the variable and draws the page. The two can never drift apart, and the status line, which a screen reader speaks, always tells the same story as the panel.

**4. Late answers.** Each opening makes its own loading object. When the answer comes, `screen === mine` asks whether that very object is still there. If someone has chosen another test, it is not, and the answer is dropped. The same line drops late failures.

**5. The focus.** `Try again` removes itself from the page. Move the focus to the test's button first, or the keyboard user starts again at the top of the page.

## Common mistakes

- **The old report carried along** as `last`, to avoid an empty panel. The wrong values now stand under the name of another test. In a lab that is dangerous.
- **The answer shown without a question.** With fast answers nobody notices. Thyroid takes longer and lands on top of Blood sugar.
- **Focus forgotten.** With a mouse everything seems fine.
- **One shape with `test?` and `report?`, and `!` at each use.** It is the old page in new clothes: every mix is allowed again.

## The whole solution

[[code-tabs]]
