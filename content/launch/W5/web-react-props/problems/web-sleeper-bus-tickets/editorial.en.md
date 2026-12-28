## The idea

Props look like HTML attributes, but there is one big difference. An HTML attribute is always text. A prop can be any value, and you choose which by the way you write it. Quotes give a text. Braces give whatever JavaScript stands inside them.

## Step by step

**1. The fare is a number.** `Ticket` works out `props.fare + 25`. With a number that is a sum, and with a text it only joins the two:

```jsx
<Ticket fare="450" />   // "450" + 25 is "45025"
<Ticket fare={450} />   // 450 + 25 is 475
```

**2. No blanket.** `blanket="false"` is a text of five letters. Every text that is not empty counts as true, so the mark appears. Write `blanket={false}`, or leave the prop out, as we do:

```jsx
<Ticket passenger="Meena" berth="L2" fare={450} />
```

**3. With a blanket.** The name alone is enough. `blanket` and `blanket={true}` are the same thing.

**4. The total.** `Total` adds the fees to `fares`, so it needs numbers as well: 1990 and 4 times 25 make 2090. Braces take a sum too, so `fares={450 + 620 + 380 + 540}` is just as right.

## Common mistakes

- **One number still in quotes.** Three tickets are right, and Joseph has to pay ₹54025. Nothing warns you, so look at each ticket.
- **`blanket="false"`.** It reads like "no" and means "yes". On Kavya's ticket the mark stands where it should not.
- **A blanket forgotten.** A prop that is left out arrives as `undefined`, and that does not count as true. Joseph would freeze.
- **The total in quotes.** `fares="1990"` gives ₹1990100. `tickets="4"` does no harm here, because `*` turns the text into a number. Do not count on that: `+` does not.

## The whole solution

[[code-tabs]]
