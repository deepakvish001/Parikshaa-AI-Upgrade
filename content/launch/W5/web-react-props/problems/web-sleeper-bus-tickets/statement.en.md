Four friends are taking the night bus to Indore. The desk has written two tickets, and Meena's is wrong: she has to pay ₹45025 and gets a blanket she did not ask for. **Put her ticket right in `tickets.jsx`, add the two that are missing, and put the total right.** The components `Ticket` and `Total` are given; you only give them their props.

How a prop is written decides what arrives:

- a text stands in quotes: `berth="L2"`
- a number stands in braces: `fare={620}`. In quotes it would be a text, and text plus 25 is only joined.
- true or false stands in braces too: `blanket={true}`, `blanket={false}`. The name alone, `blanket`, means true. A prop you leave out is not true.

The four tickets, in this order:

- Meena, berth `L2`, fare 450, no blanket
- Farhan, berth `U5`, fare 620, with a blanket (this one is right)
- Kavya, berth `L7`, fare 380, no blanket
- Joseph, berth `U1`, fare 540, with a blanket

`Total` comes last. It takes two numbers: `tickets` is 4, and `fares` is the four fares together, 1990.

**Example.** `Ticket` adds a booking fee of ₹25, so Meena's ticket must say `₹475`, without the mark `Blanket`. The total must say `₹2090`.
