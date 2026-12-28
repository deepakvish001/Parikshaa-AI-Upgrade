## The idea

Text between two tags is fixed. When a value should stand there, open braces: inside them JSX is JavaScript again. React works the piece out and puts the result on the page. It does so each time the component runs, so the board can follow the boat.

## Step by step

**1. Put the plain values in.** `boat` is an object, so each value is `boat.` and its name:

```jsx
<h2>{boat.name}</h2>
<p className="time">{boat.time}</p>
```

**2. Mix text and value.** What stays the same is written outside the braces:

```jsx
<p className="seats">Seats left: {boat.seats}</p>
```

The number 0 is shown too, so a full boat says `Seats left: 0`.

**3. Work out the price.** Braces take any expression, that is, anything with a value:

```jsx
<p className="family">Family of four: ₹{boat.fare * 4}</p>
```

For Ganga Lehar this is 40 × 4 = 160, for Moti Rani 55 × 4 = 220. An `if` or a `for` has no value, so it cannot stand in braces.

**4. Click Next boat.** `main.jsx` puts the next boat into `boat` and draws `<GhatBoard />` again. The function runs again, reads `boat` again, and all four lines change.

## Common mistakes

- **The values read at the top of the file.** `const name = boat.name;` above the function runs only once, when the page opens. The first boat is right, and then the board never changes. Inside the function the same line is fine.
- **Quotes in the braces.** `{"boat.name"}` is a piece of text, so the board says boat.name.
- **`${ }` instead of `{ }`.** The dollar sign belongs to template strings in JavaScript. In JSX it is one more character, and the board says ₹$160.
- **`₹160` typed in.** It fits the first boat alone.

## The whole solution

[[code-tabs]]
