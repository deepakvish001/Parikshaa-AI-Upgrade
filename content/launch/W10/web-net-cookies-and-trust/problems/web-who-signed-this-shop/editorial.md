## Problem

**Is the licence right for this host and day, and how many papers does the shortest way to a trusted office need?**

```text
Input                                            Output
3                                                ok 3
chai.bazaar.example 50                           wrong name
1 90 Town *.bazaar.example                       wrong date
3
Town North 1 40 yes -
Town South 20 90 yes -
South Root 1 60 yes 1
Root
a.chai.bazaar.example 50
1 90 Root *.bazaar.example chai.bazaar.example
0
Root
chai.bazaar.example 91
1 90 Root Chai.Bazaar.example
0
Root
```

In case 1 `Town` has two papers. The one from `North` ended on day 40, so the way goes through `South`, and licence, `Town`, `South` make 3. Case 2 fails by its name, case 3 by its date.

## Understand The Problem

- The trusted office is not counted and needs no paper.
- A limit looks down, to the licence, not up.
- One office may stand in several papers.

> **Note:** Click the sign beside the address in your browser and open the certificate: you see the names, the dates and the chain. The rules are in RFC 5280 (chains) and RFC 9525 (names). A real check also tests every signature and more fields.

## Coming Up With The Solution

### Example 1: a fair stall

The licence is signed by `A`. Papers: `A` by `B`, `B` by `M`, `A` by `M`, and `M` by `Root` with limit 1. Round 0 holds `A`; its papers lead to `B` and `M`. Round 1: `M` has one paper below, allowed, and leads to `Root`. Round 2 holds `Root`: the length is 3.

**Why this example?** Through `B` the office `M` would have two papers below it and break its limit.

### Brute force

Try every chain. With two offices on each level and two papers each, 40 levels give about 2^40 chains.

### Optimal

Offices are points, usable papers are arrows upwards. Walk in rounds from the signer. Round `d` holds the offices reached with `d` papers. An office is kept only in its first round: fewer papers below keeps every limit that more papers would keep. The first round with a trusted office gives `d + 1`.

## Writing The Solution

Read the input, call `checkShop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Going deep first and marking offices as visited. The long way may arrive first, and then the limit fails although a short way exists.

**Climb in rounds, and the first trusted office you meet is the nearest one.**
