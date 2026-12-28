## Why a right shelf made red tests

The starter's first test says: the first parcel gets place 1. The rule says: a parcel gets the lowest **free** place. These are the same only on an empty shelf, and nobody promised an empty shelf. The module was loaded with two parcels of yesterday on it.

So before any test can say what should happen, it must know where it begins. A module that keeps state is loaded once for the whole file, and every test in the file touches the same shelf.

## A known start for every test

`beforeEach` runs a function before each test. The module already has the right one:

```js
import { beforeEach } from "node:test";

beforeEach(clearShelf);
```

Now a test reads from top to bottom without its neighbours: it puts up what it needs, does one thing, and compares. You can move it, delete the one above it or run it alone, and it says the same.

Clearing once at the top of the file is not enough. The second test then starts from what the first one left. When the first turns red, the ones after it turn red too, and you cannot tell which rule is broken.

## One rule, one test

Go through the table and ask of each sentence: what would I see if it were not true?

- **Lowest free place.** Two parcels in a row get 1 and 2 even if the shelf only counts upwards. A gap low down shows the rule: put up two, give back the **first**, and the next parcel must get 1.
- **The same slip twice.** The same number again, and `freePlaces()` has not gone down.
- **Full.** Fill all the places, then bring one more.
- **Not there.** `giveBack` must give `null`. `assert.equal` from `node:assert/strict` is strict, so 0 does not pass as `null`.

## The helper has a rule too

Every test trusts `clearShelf`, so it needs a test of its own, on the hardest shelf there is, a full one:

```js
test("clearing a full shelf frees every place", () => {
  fillShelf();
  clearShelf();
  assert.equal(freePlaces(), PLACES);
});
```

If the last place stayed taken, most other tests would not notice, because they use only the low places.

## Common mistakes

- **Expecting 3 and 4** because two parcels are there today. That makes yesterday's parcels part of the test, and tomorrow it is red.
- **Giving back only the newest parcel.** The freed place is then also the next one, so the rule of the lowest place is never tried.

## The whole solution

[[code-tabs]]
