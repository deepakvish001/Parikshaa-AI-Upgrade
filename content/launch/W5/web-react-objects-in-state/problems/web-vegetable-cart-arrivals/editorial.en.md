## The idea

`sort` and `reverse` do not make a new list. They change the list they are called on and give back that same list. The broken page has two faults from this one cause. React gets the same list again, so it draws nothing. And `carts` itself is now in another order, so nobody knows any more who came first.

## Step by step

**1. See what is really state.** The buyer chooses one thing: the order. So keep only its name.

```jsx
const [order, setOrder] = useState("As they came");
```

**2. For each order, say how it follows from `carts`.**

```jsx
"Last cart first": () => [...carts].reverse(),
"Cheapest first": () => [...carts].sort((a, b) => a.price - b.price),
```

`[...carts]` is a new list with the same six carts in it. Only this copy is turned or sorted.

**3. Work the list out while the component runs.**

```jsx
const list = orders[order]();
```

It starts from `carts` every time. So the button before it does not matter, and a second click gives the same list.

**4. Equal prices.** `sort` keeps carts with equal prices in the order it found them. Ramesh and Iqbal both ask for ₹24, and Ramesh came first. For dearest first, compare `b.price - a.price`, and they still stand that way.

**5. The pressed button** is the one whose name is the order: `aria-pressed={name === order}`.

## Common mistakes

- **Copying too late.** `[...carts.sort(…)]` does show a change. But `carts` was sorted before the copy was made, and As they came shows the sorted list.
- **Turning round what is on the page.** After Cheapest first this gives a list by price, and each further click flips it again.
- **Dearest first as cheapest first, turned round.** The equal prices are turned round too, so Iqbal stands before Ramesh.
- **`a.price > b.price` in the compare function.** It gives true or false. `sort` needs a number below 0, 0, or above 0.

## The whole solution

[[code-tabs]]
