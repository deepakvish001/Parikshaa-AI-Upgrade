## The idea

A body is a wish, not a fact. Anyone can write any field into it, with one line in a terminal. So the server names the fields it takes, and sets all others itself. Then it says what it made: `201`, the address in `Location`, and the new customer with its number.

## Step by step

**1. Take three fields by name.** What you do not name never gets in:

```js
const { name, area, rotis } = req.body;
```

**2. Build the customer once.** Put it into a variable with `nextId()`, `0`, `false` and `today()`. The list, the address and the answer all use this one object, so they always agree.

**3. Answer.** `status(201)` says that something new exists. `location(...)` sets the header, and `json(customer)` sends the customer.

## Common mistakes

- **`{ id: nextId(), balance: 0, ...req.body }`**: with a spread the later field wins, so the caller sets the balance after all.
- **`{ ...req.body, id: nextId(), balance: 0 }`** looks safe, but a field nobody has thought of yet, such as `discount`, is still kept. On the day the kitchen begins to use that field, some customers have it already.
- **`nextId()` a second time for `Location`.** Each call gives a new number, so the address opens nobody.
- **`rotis || 4`** turns `0` into `4`. Some people take only rice and dal.

## The whole solution

[[code-tabs]]

This fault is so common that it has a name: mass assignment.
