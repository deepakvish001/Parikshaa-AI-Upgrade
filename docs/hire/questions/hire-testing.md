# Software testing: 19 questions

**Waiting for the owner's reading: not in the Library.** Made from `packages/api/src/content/library/` by `scripts/library-pages.mjs`: change them there.

### 1. Test design (easy)

A form should accept ages from 18 to 60, both included, and refuse all others. Which four ages check its limits best?

1. 19, 30, 45, 59
   *All four are well inside. A form that takes everyone would pass.*
2. ✅ 17, 18, 60, 61
   *On each limit and just past it, where a `<` written for a `<=` shows.*
3. 1, 17, 61, 99
   *All four should be refused. A form that refuses 18 and 60 as well would pass.*
4. 18, 30, 45, 60
   *The limits are there, but nothing outside them is tried.*

<sub>qa-ages-at-edges. Worked out again by a program (node).</sub>

### 2. Bug reports (easy)

On the morning a company opens its new site, its own name is misspelt in large letters on the first page. Everything works. How is this bug best marked?

1. High severity, high priority
   *Severity is how much of the product fails. Nothing does.*
2. High severity, low priority
   *It is the other way round on both counts.*
3. Low severity, low priority
   *It harms nothing that works, but every visitor sees it: it cannot wait.*
4. ✅ Low severity, high priority
   *Nothing is broken, so its severity is low; it should be put right first, so its priority is high.*

<sub>qa-name-misspelt. Checked by reading only.</sub>

### 3. Testing a change (easy)

The search has been rewritten. The team now runs the tests of sign-in, payment and reports again, though nobody touched them. What is this for?

1. ✅ To find out whether the change broke something that worked before
   *This is regression testing: parts that nobody meant to change can still depend on what was changed.*
2. To see how many people the site can serve at once
   *That is load testing, and needs many at a time, not old tests again.*
3. To check that the new search does what was asked for
   *The search's own tests do that. These are of other parts.*
4. To let users say whether they like the change
   *That is acceptance testing, done by users or for them.*

<sub>qa-old-tests-again. Checked by reading only.</sub>

### 4. Bug reports (easy)

Which report helps a developer most?

1. "Payment is broken again, please fix it today."
   *It says how urgent it is, and nothing of what was done or seen.*
2. "The pay button does not work on my phone."
   *It is a start. Which phone, what was in the basket, and what happened on the tap are still to be asked.*
3. ✅ "Basket with 2 items, coupon SAVE10, tap Pay: a blank page. Expected the bank's page. Android 15, Chrome. Every time."
   *It has the steps, what came, what should have come, where, and how often. The developer can do the same and see it.*
4. "I think the coupon code has a null pointer in it."
   *A guess at the cause. It may be wrong, and it does not say how to see the trouble.*

<sub>qa-useful-report. Checked by reading only.</sub>

### 5. Smoke testing (easy)

Each night's new build is first opened, signed in to, and used for one small order, all in five minutes. Only then does the long testing begin. What is the short round for?

1. To take the place of the long testing on busy days
   *It touches a few main paths. Most of the product is not looked at.*
2. ✅ To see whether the build is sound enough to be worth testing at all
   *This is a smoke test. If sign-in fails, hours of other tests would only fail too.*
3. To find the smallest mistakes first
   *It finds only the largest.*
4. To measure how fast the build is
   *It takes five minutes because it is short, not because it times anything.*

<sub>qa-worth-testing. Checked by reading only.</sub>

### 6. Coverage (medium)

What is the smallest number of calls that takes each `if` both ways, true and false?

```js
function fee(total, member) {
  let f = 40;
  if (total >= 500) f = 0;
  if (member) f = f / 2;
  return f;
}
```

Answer: **2**

The two `if`s do not depend on each other, so one call can take both as true and another both as false, such as `fee(600, true)` and `fee(100, false)`: **2**.

4 is every combination, which is path coverage. Note that these two calls miss a member's small order, the only one where halving shows.

<sub>qa-both-ways. Worked out again by a program (node).</sub>

### 7. Testing a change (medium)

A developer says bug 214 is fixed. What should the tester do first with the new build?

1. ✅ Repeat the very steps in the report of bug 214
   *This is retesting: does the thing that failed now work? Looking for new damage comes after.*
2. Run the whole set of regression tests
   *It is worth doing next. But if 214 is still there, the build goes back anyway.*
3. Close the bug, since the developer has tested it
   *The report is closed when someone has seen it work in the build, not when it is said to.*
4. Read the change in the code and decide from that
   *It may help in choosing what else to try. It does not show that the product now works.*

<sub>qa-same-steps. Checked by reading only.</sub>

### 8. Reliable tests (medium)

A test of a page clicks "Pay" and fails about one time in ten, because the button now and then takes longer to appear. Which change is best?

1. Run a failed test again, and count it as passed if the second run passes
   *It hides this, and it would hide a real fault that comes one time in ten.*
2. Wait five seconds before the click
   *Every run is now slower, and it still fails on the day the button takes six.*
3. Take the test out
   *Nobody then knows whether paying works.*
4. ✅ Wait until the button is there and can be clicked, with a limit
   *It goes on as soon as it can, and fails only when the button really does not come.*

<sub>qa-late-button. Checked by reading only.</sub>

### 9. Test doubles (medium)

The order tests run on every change, some hundred times a day, and each order would charge a card through the bank's service. What is the usual way?

1. Leave payment out of the tests
   *Then what the shop does when a card is refused is never tried.*
2. Use a real card and send the money back each night
   *It is slow, costs fees, and the tests fail whenever the bank's service does.*
3. ✅ Put a stand-in where the bank's service is, which answers as the tests tell it to
   *The order code runs as it is, and a test can ask for a refusal or a delay. A few tests against the bank's own test system go beside it.*
4. Run the order tests once a month
   *A fault would be found weeks after it was made, among hundreds of other changes.*

<sub>qa-real-money. Checked by reading only.</sub>

### 10. Verification and validation (medium)

An app for shopkeepers does everything its written requirements say, and every test passes. The shopkeepers cannot use it: it asks for twelve fields for each sale. What was missed?

1. Verification: whether the product was built as written
   *It was. That is just what the passing tests say.*
2. ✅ Validation: whether what was written is what people need
   *Showing an early version to a few shopkeepers would have found it.*
3. Regression testing
   *Nothing that used to work has stopped working.*
4. Unit testing
   *Tests of the parts would agree with the requirements too, and those were the trouble.*

<sub>qa-right-thing. Checked by reading only.</sub>

### 11. Test levels (medium)

A shop has 500 tests, all of which open a browser, and they take six hours. Most check the rules for discounts. How can the team have an answer in minutes and still check the rules?

1. ✅ Test the rules by calling the discount code directly, and keep a few browser tests for the main paths
   *Such a test takes thousandths of a second. The browser is needed only to see that the parts work together.*
2. Run the 500 only on the day before a release
   *The answer then comes at the worst time, and nobody knows which change is to blame.*
3. Pick 20 of the 500 by lot each time
   *It is quick, and most of the rules are not checked in any one run.*
4. Write 500 more, so that each takes less time
   *A browser test's time goes into the browser, however little it checks.*

<sub>qa-six-hours. Checked by reading only.</sub>

### 12. Test design (medium)

A parcel of up to 5 kg costs Rs 60 to send, and a heavier one Rs 100. Which weight shows the mistake in this code?

```js
function price(kg) {
  if (kg < 5) return 60;
  if (kg > 5) return 100;
}
```

1. 4.9 kg
   *It gives 60, as it should.*
2. 5.1 kg
   *It gives 100, as it should.*
3. ✅ 5 kg
   *It is neither less nor more than 5, so neither line runs and no price comes back. It should be 60.*
4. 0.1 kg
   *It gives 60, as it should.*

<sub>qa-parcel-gap. Worked out again by a program (node).</sub>

### 13. Reliable tests (medium)

What does this test tell us when it passes?

```js
test("adds the tax", () => {
  addTax(200);
});
```

1. That the tax on 200 is right
   *Nothing compares the result with what it should be.*
2. That `addTax` gives a number
   *What it gives is not looked at.*
3. Nothing whatever: a test without a check cannot fail
   *It fails if `addTax` throws an error, so it tells us a little.*
4. ✅ Only that `addTax(200)` ran without an error
   *It would pass just the same if the tax came out as zero.*

<sub>qa-nothing-asked. Checked by reading only.</sub>

### 14. SDLC (medium)

A requirement says that a refund goes to "the customer's account", and does not say whether that is the bank or the shop's wallet. When is it cheapest to find this out?

1. When the refund page is tested
   *The page, and all that hangs on it, has then been built on a guess.*
2. ✅ When the requirement is read by a tester, before any code
   *The answer costs one question. Later it costs the code, its tests and whatever was built upon them.*
3. When the first customers ask for refunds
   *This is the dearest: money has gone to the wrong place.*
4. When the refund code is reviewed
   *It is better than in testing, but the code is written already.*

<sub>qa-cheapest-time. Checked by reading only.</sub>

### 15. Test design (hard)

A page is to be tested in 3 browsers, 2 languages and with 2 ways of paying. All combinations would take 12 runs. What is the smallest number of runs in which every pair of choices comes together at least once: each browser with each language, each browser with each way of paying, and each language with each way of paying?

Answer: **6**

The 3 browsers and 2 languages alone make 6 pairs, and a run has only one of them, so there cannot be fewer than 6. **6** are enough: with each browser, use both languages and both ways of paying, one of each to a run, and join them the other way round for one of the browsers.

4 covers the languages with the ways of paying, and leaves a browser short.

<sub>qa-all-pairs. Worked out again by a program (node).</sub>

### 16. Coverage (hard)

The tests of a function run every line of it, and all pass. What kind of fault can still be there, however good the checks are?

1. A line that is never reached
   *Every line was reached.*
2. A wrong result for one of the inputs that were tried
   *A good check of that result would have failed.*
3. ✅ A case that the function should handle and has no line for
   *Coverage measures the lines there are. What was forgotten has none, and nothing points to it.*
4. An error thrown for one of the inputs that were tried
   *The test of that input would have failed.*

<sub>qa-every-line-ran. Checked by reading only.</sub>

### 17. Reliable tests (hard)

A test passes each time it is run by itself, and fails each time the whole set is run in its usual order. What is the most likely cause?

1. ✅ An earlier test leaves something behind, such as a row in the database
   *Alone, the test begins clean. Each test should make what it needs and not count on what others leave.*
2. The code it tests is too slow
   *It would then fail alone too, or now and then, and not each time in company.*
3. The computer has too little memory
   *This makes tests fail here and there, not always the same one.*
4. The test has no check in it
   *A test without a check hardly ever fails.*

<sub>qa-alone-it-passes. Checked by reading only.</sub>

### 18. Load testing (hard)

A server is quick after each start and grows slower day by day, until on the third day it must be started again. The number of visitors is the usual one. Which test would have shown this before release?

1. One with ten times the usual visitors for ten minutes
   *A stress test finds where it breaks under a crowd. Here there is no crowd.*
2. One with a sudden jump in visitors
   *A spike test shows how it takes the jump and recovers. Nothing here jumps.*
3. One with the usual visitors for an hour
   *It would look healthy: the trouble takes days to show.*
4. ✅ One with the usual visitors for several days
   *A soak test. Something is used up little by little, such as memory that is never given back, and only time shows it.*

<sub>qa-third-day. Checked by reading only.</sub>

### 19. Reliable tests (hard)

This test fails. What is wrong, and what should be done?

```js
expect(0.1 + 0.2).toBe(0.3);
```

1. The language adds wrongly; report it
   *It adds as nearly every language does. 0.1 and 0.2 cannot be held exactly in binary.*
2. ✅ The test asks for exactness that decimals in binary do not have; check that the two are close enough
   *The sum is 0.30000000000000004. `toBeCloseTo(0.3)` allows for that. Money is better kept in whole paise.*
3. Use `==` in place of `toBe`
   *The two numbers differ, however they are compared.*
4. Change the 0.3 to 0.30000000000000004
   *It passes, and says to the next reader that this is the wanted answer.*

<sub>qa-point-three. Worked out again by a program (node).</sub>
