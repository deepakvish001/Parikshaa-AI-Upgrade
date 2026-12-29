# Python: 20 questions

**Waiting for the owner's reading: not in the Library.** Made from `packages/api/src/content/library/` by `scripts/library-pages.mjs`: change them there.

### 1. Strings (easy)

What does this print?

```python
s = "monsoon"
print(s[1:4])
```

1. `mon`
   *This is `s[0:3]`: the first letter is number 0, not 1.*
2. ✅ `ons`
   *Letters 1, 2 and 3 are o, n and s. A slice stops before its second number.*
3. `onso`
   *This counts letter 4 as well; the second number of a slice is left out.*
4. `mons`
   *This is `s[:4]`, from the start.*

<sub>py-slice-word. Worked out again by a program (python).</sub>

### 2. Dictionaries (easy)

What happens when this runs?

```python
stock = {"tea": 4}
print(stock.get("milk", 0) + stock["tea"])
```

1. ✅ It prints `4`
   *There is no "milk", so `get` gives its second argument, 0, and 0 + 4 is 4.*
2. It stops with a `KeyError`
   *`stock["milk"]` would. `get` never does: it is for keys that may be missing.*
3. It stops with a `TypeError`
   *Without the 0, `get` would give `None`, and `None + 4` is a TypeError. Here it gives 0.*
4. It prints `0`
   *0 is what `get` gives for "milk"; the 4 of tea is still added.*

<sub>py-get-missing. Worked out again by a program (python).</sub>

### 3. Dictionaries (easy)

A program keeps the price of each seat in a dictionary, by its row and number. Which of these can be the key?

1. `[4, 12]`
   *A list can be changed, so Python does not let it be a key: `TypeError: unhashable type`.*
2. `{4, 12}`
   *A set can be changed too, and it would not remember which number is the row.*
3. `{"row": 4, "seat": 12}`
   *A dictionary cannot be a key of another one, for the same reason as a list.*
4. ✅ `(4, 12)`
   *A tuple cannot be changed, and neither can the numbers in it, so it can be a key.*

<sub>py-key-kind. Worked out again by a program (python).</sub>

### 4. Loops (easy)

What number does this print?

```python
total = 0
for n in range(2, 10, 3):
    total += n
print(total)
```

Answer: **15**

`range(2, 10, 3)` gives 2, 5 and 8, and 2 + 5 + 8 = **15**.

26 counts 11 as well, which is past the end. 44 leaves out the step and adds every number from 2 to 9.

<sub>py-range-sum. Worked out again by a program (python).</sub>

### 5. Functions (easy)

What does the last line print?

```python
def bill(amount):
    amount * 1.05

print(bill(200))
```

1. `210.0`
   *The function works 210.0 out and lets it go: there is no `return`.*
2. `200`
   *Nothing hands the argument back either.*
3. ✅ `None`
   *A function that ends without a `return` gives `None`.*
4. Nothing: it stops with an error
   *A line that only works a value out is allowed; its value is not used.*

<sub>py-print-return. Worked out again by a program (python).</sub>

### 6. Functions (medium)

What does this print?

```python
def log(item, seen=[]):
    seen.append(item)
    return len(seen)

log("a")
log("b")
print(log("c", []), log("d"))
```

1. `1 1`
   *This takes the default to be a new list at each call. It is made once, when `def` runs.*
2. ✅ `1 3`
   *The third call brings its own list, so 1. The others share the default list, which has a and b in it when d comes: 3.*
3. `3 4`
   *This takes the third call to use the default list too; it was given a list of its own.*
4. `1 4`
   *This counts c in the shared list. It went into the list the call brought.*

<sub>py-default-list. Worked out again by a program (python).</sub>

### 7. Lists (medium)

A cinema's seats start as three rows of two. What does this print?

```python
seats = [[0] * 2] * 3
seats[0][0] = 5
print(sum(row[0] for row in seats))
```

1. `5`
   *This would be so if the three rows were three lists.*
2. `0`
   *The change is made in the list itself, not in a copy, so it does show.*
3. ✅ `15`
   *`* 3` repeats one and the same row three times. Setting its first seat shows in all three: 5 + 5 + 5.*
4. `30`
   *This takes both seats of the row to become 5; only the first does.*

<sub>py-same-row. Worked out again by a program (python).</sub>

### 8. Generators (medium)

What does this print?

```python
squares = (n * n for n in range(4))
print(sum(squares), sum(squares))
```

1. ✅ `14 0`
   *A generator gives its values once. The first `sum` takes 0, 1, 4 and 9; nothing is left for the second.*
2. `14 14`
   *A list, in square brackets, would do this: it keeps its values.*
3. `30 0`
   *This squares 1 to 4; `range(4)` is 0 to 3.*
4. It prints 14 and then stops with an error
   *Going over a finished generator is no error: it is simply empty, and the sum of nothing is 0.*

<sub>py-spent-generator. Worked out again by a program (python).</sub>

### 9. Functions (medium)

What does this print?

```python
prices = []
for kg in range(3):
    prices.append(lambda: kg * 10)
print([p() for p in prices])
```

1. `[0, 10, 20]`
   *This would be so if each lambda kept the value `kg` had when it was made. `lambda kg=kg: kg * 10` does.*
2. `[0, 0, 0]`
   *They all read one `kg`, but its last value, not its first.*
3. `[30, 30, 30]`
   *The loop ends with `kg` at 2: 3 is never reached.*
4. ✅ `[20, 20, 20]`
   *A lambda looks `kg` up when it is called. By then the loop is over and `kg` is 2 for all three.*

<sub>py-late-names. Worked out again by a program (python).</sub>

### 10. Exceptions (medium)

What does this print?

```python
def fare(text):
    try:
        amount = int(text)
    except ValueError:
        amount = 0
    else:
        amount += 5
    return amount

print(fare("20"), fare("free"))
```

1. `20 0`
   *The `else` of a `try` does run, when nothing went wrong in it.*
2. ✅ `25 0`
   *20 is read without trouble, so `else` adds 5. "free" goes to `except`, which sets 0, and `else` is left out.*
3. `25 5`
   *`else` does not run after an `except`. A line below the whole `try`, or in a `finally`, would run for both.*
4. `20 5`
   *It is the other way round: `else` belongs to the time that went well.*

<sub>py-try-else. Worked out again by a program (python).</sub>

### 11. Dictionaries (medium)

What does this print?

```python
visits = {}
for city in ["Agra", "Pune", "Agra", "Surat", "Pune", "Agra"]:
    visits[city] = visits.get(city, 0) + 1
print(max(visits, key=visits.get))
```

1. ✅ `Agra`
   *`max` goes over the cities and compares them by their counts; Agra has 3.*
2. `3`
   *3 is the count it compares by. What it gives back is the city.*
3. `Surat`
   *The last in the alphabet: what `max(visits)` gives, without the `key`.*
4. `('Agra', 3)`
   *Going over a dictionary gives its keys. Pairs come from `visits.items()`.*

<sub>py-busiest-word. Worked out again by a program (python).</sub>

### 12. Numbers (medium)

What does this print?

```python
print(-7 // 2, -7 % 2)
```

1. `-3 -1`
   *C and Java do this: they cut towards zero. Python goes down to the next whole number.*
2. `-4 -1`
   *The remainder has the sign of the number divided by, 2, so it is not negative. And −4 × 2 − 1 is −9, not −7.*
3. ✅ `-4 1`
   *−3.5 goes down to −4, and the remainder makes up the rest: −4 × 2 + 1 = −7.*
4. `-3.5 1`
   *`//` gives a whole number here; `/` gives −3.5.*

<sub>py-floor-below-zero. Worked out again by a program (python).</sub>

### 13. Large lists (medium)

This takes minutes on a file of two lakh order numbers, nearly all different. Which one change helps the most?

```python
seen = []
for order in orders:
    if order not in seen:
        seen.append(order)
```

1. Sort `orders` first
   *`not in` still walks through the whole of `seen` for each order; sorting shortens no walk.*
2. Write `seen += [order]` in place of `append`
   *Adding at the end is fast either way. The time goes into looking.*
3. Put the loop inside a function
   *It makes each step a little faster, and there are still some 20 billion comparisons.*
4. ✅ Make `seen` a set, and use `add`
   *A set finds an order in about the same short time however many it holds; a list is read from the start each time.*

<sub>py-seen-set. Checked by reading only.</sub>

### 14. Files (medium)

What does `with open("sales.csv") as f:` make sure of, that `f = open("sales.csv")` with `f.close()` on the last line does not?

1. That the file is there
   *If it is not, both stop with `FileNotFoundError`.*
2. ✅ That the file is closed even if a line in between fails
   *`with` closes it on the way out, whichever way that is. A `close()` on the last line is never reached after an error.*
3. That nobody else can change the file meanwhile
   *Neither locks it.*
4. That the whole file is read at once
   *Neither reads anything until it is asked to.*

<sub>py-with-file. Worked out again by a program (python).</sub>

### 15. Classes (hard)

What does this print?

```python
class Base:
    def name(self): return "b"

class Left(Base):
    def name(self): return "l" + super().name()

class Right(Base):
    def name(self): return "r" + super().name()

class Both(Left, Right):
    pass

print(Both().name())
```

1. ✅ `lrb`
   *The order for `Both` is Both, Left, Right, Base. In `Left`, `super()` is the next in that order, `Right`, not `Left`'s own parent.*
2. `lb`
   *This takes `super()` in `Left` to be `Base`, which it is for a plain `Left()`.*
3. `lbrb`
   *This goes up each side in turn. `Base` comes once in the order, last.*
4. `rlb`
   *The parents are taken as they are written, `Left` first.*

<sub>py-diamond-order. Worked out again by a program (python).</sub>

### 16. Decorators (hard)

What does this print?

```python
def twice(f):
    return lambda x: f(f(x))

def plus_one(f):
    return lambda x: f(x) + 1

@plus_one
@twice
def triple(x):
    return x * 3

print(triple(2))
```

1. `7`
   *2 × 3 + 1: `twice` left out.*
2. `22`
   *The decorators the other way round: (2 × 3 + 1) × 3 + 1.*
3. ✅ `19`
   *The one nearest the function goes on first. `twice` makes 2 × 3 × 3 = 18, and `plus_one`, outside it, adds 1 once.*
4. `18`
   *`twice` alone, without the 1.*

<sub>py-two-wrappers. Worked out again by a program (python).</sub>

### 17. Threads (hard)

A program works out a score for 4,000 pictures in plain Python code, no libraries. On a computer with four cores, four threads finish hardly sooner than one. It runs on the usual build of CPython. What is the reason, and what helps?

1. Four threads are too few; use forty
   *More threads wait for the same lock, and changing between them costs more.*
2. Threads share variables, so each needs a lock of its own around the work
   *Locks keep shared data right; they never make the work faster.*
3. Starting a thread takes longer than scoring a picture; use `async` functions
   *Four threads are started once, not one for each picture. And `async` runs on one thread: it helps with waiting, not with working.*
4. ✅ Only one thread runs Python code at a time; use processes
   *The usual build has one lock for the interpreter (the GIL). Processes each have their own, so four can work at once.*

<sub>py-threads-pictures. Checked by reading only.</sub>

### 18. Classes (hard)

What happens when this runs?

```python
class Coin:
    def __init__(self, value):
        self.value = value
    def __eq__(self, other):
        return self.value == other.value

print(len({Coin(5), Coin(5)}))
```

1. It prints `1`
   *It would if the class also had a `__hash__` that is the same for equal coins.*
2. ✅ It stops with a `TypeError`
   *A class that defines `__eq__` and no `__hash__` cannot be hashed, so its objects cannot go into a set.*
3. It prints `2`
   *It would without `__eq__`: then each object is equal only to itself.*
4. It prints `10`
   *`len` counts the coins; it does not add their values.*

<sub>py-equal-not-hashable. Worked out again by a program (python).</sub>

### 19. Lists (hard)

What does this print?

```python
bills = [20, 40, 60, 75, 80]
for b in bills:
    if b % 20 == 0:
        bills.remove(b)
print(bills)
```

1. `[75]`
   *This is what it was meant to do. `[b for b in bills if b % 20 != 0]` does it.*
2. `[40, 75, 80]`
   *80 is reached, and removed. Of those that should go, only 40 is stepped over.*
3. ✅ `[40, 75]`
   *The loop goes by place. When 20 goes, 40 moves into the first place, which is done with, and the second now holds 60. When 60 goes, 75 is stepped over the same way, and the third place holds 80, which goes.*
4. It stops with a `RuntimeError`
   *A dictionary that changes size while it is looped over does this; a list says nothing.*

<sub>py-remove-while-looping. Worked out again by a program (python).</sub>

### 20. Async (hard)

Each call to `ask_bank()` waits one second for a reply, with `await asyncio.sleep(1)`, and does nothing else that takes time. About how long does this take?

```python
async def main():
    await ask_bank()
    await asyncio.gather(ask_bank(), ask_bank(), ask_bank())
```

1. ✅ 2 seconds
   *The first call is waited for alone: one second. The three in `gather` wait together: one more.*
2. 4 seconds
   *This takes the four waits one after another. `gather` lets three of them pass at the same time.*
3. 1 second
   *This takes all four together. The first `await` ends before `gather` begins.*
4. 3 seconds
   *This gives the first call a second and shares two among the other three; waits that pass together are not shared out.*

<sub>py-three-waits. Worked out again by a program (python).</sub>
