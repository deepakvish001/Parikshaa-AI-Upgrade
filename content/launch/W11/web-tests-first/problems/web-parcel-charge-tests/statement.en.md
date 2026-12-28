At the courier counter in Nashik, Sunita puts a parcel on the scale and `charge.js` tells her the price. Before the office changes that file, it wants **tests**: a small program that calls the code and says whether each answer is right.

`charge.js` is given and right. `parcelCharge(grams)` takes the weight in whole grams and gives the price in rupees, as a number:

| Weight | Price |
|---|---|
| up to 500 g | `40` |
| more than 500 g, up to 2000 g | `75` |
| more than 2000 g | `120` |

**Finish `charge-test.js`.** The first row has its test already. Write **one test for each of the other two rows**, in the same form:

- `test("…", () => { … })` holds one test. Its name says what should happen.
- Inside, three steps: **prepare** what goes in, **do** the one call, **compare** the answer.
- `assert.equal(charge, 40)` is quiet when the two are the same. When they differ, the test fails.

Press Run. With the right code every test is green, and the program ends with exit code `0`. One red test makes it another number.

**How your tests are checked.** They run with the right `charge.js`, and must be green. Then they run with copies of it that hold **one mistake each**, such as a parcel of 1500 g for `40`. There, at least one test must be red. Any weight inside a row will do.
