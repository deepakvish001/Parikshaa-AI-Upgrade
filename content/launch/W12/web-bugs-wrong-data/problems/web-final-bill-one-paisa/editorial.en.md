## What we saw

Three complaints, so three requests. We read the answers in paise, without the page:

```
GET /api/bookings/108/bill
  total 10000000, slips 3333333, 3333333, 3333333
  lines[0] {"name":"Paneer Tikka","plates":300,"rate":12000,"paise":3600000}
POST /api/bookings/109/extras {"name":"Diesel","rupees":"1050.10"}
  extras[1] {"name":"Diesel","paise":105009}
GET /api/bookings/108/kitchen
  [0] {"name":"Paneer Angara","plates":300}
```

The server is wrong already, so the page only shows it. And the total of bill 108 is right: something is lost when it is shared, not when it is added.

## What to ask next

**Where does a paisa go?** There are two holes. `slipsOf` in `lib/bill.js` divides and rounds down: three times 3333333 is 9999999. The rest is thrown away. And `toPaise` in `lib/money.js`:

```
1050.10 * 100              105009.99999999999
Math.trunc(1050.10 * 100)  105009
```

1050.10 has no exact form in a binary number, and `Math.trunc` turns a tiny gap into a whole paisa. 5000 has an exact form, so the band was right.

**Who still knows the old name?** A booking keeps a copy of name and rate. The kitchen sheet looks up the name in the menu, the bill takes the copy. We search for all that reads the copied `name`, and find a third place: the search. "angara" does not find the Khan wedding.

## The repair

`Math.round` in place of `Math.trunc`: a text with two decimals is always next to the right whole number. For the slips we hand out what is left:

```js
const paise = Math.floor(total / families.length);
const left = total % families.length;
return families.map((family, place) => ({ family, paise: place < left ? paise + 1 : paise }));
```

For the name, bill and search do what the kitchen sheet does:

```js
name: names.get(dish) ?? name,
```

The rate is still the copy. That is the point of this problem: two fields were copied on the same day. One is an agreement and must stay, the other is a label and must follow the menu.

## Repairs that only look right

- **Reading the whole dish from the menu.** The name is right, but the paneer costs ₹140 today. The bill grows from ₹1,00,000.00 to ₹1,09,450.00.
- **The whole rest on the first slip.** Fine for three families. With seven families and a rest of 5 paise, the first pays 5 more than the others.
- **Changing all copies when a dish is renamed.** Good from today on. The dish was renamed in October, and that copy is still old.
- **Repairing only the bill.** The report speaks of the bill, the rule speaks of every place.

## How to see it sooner

For money, write down what must always hold and test it for 1 to 10 families: the slips add up to the total. Test the reading of rupees with ugly amounts such as 19.99, 4.35 and 1050.10, not with 5000. And next to each copied field write why it is a copy: "agreed on that day" or "only for speed". A field without an answer should not be copied.

[[code-tabs]]
