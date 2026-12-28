## The idea

Anybody can write anything into an address. So `page` is not a number, it is a **text that may be one**. Check it once, at the door, and the rest of the page works with a number that is always good.

The types say the same. `PageProps<"/orders">` is there without an import, and gives every key of `searchParams` as `string | string[] | undefined`.

## Step by step

**1. One value or none.** A small function lets a text through that is not empty. A list, an empty text and a missing key all become `undefined`. It serves `hall` and `page` alike.

**2. The last page** comes from the number of orders: `Math.ceil(orders.length / 5)`. Filter by hall first, because each hall has its own last page.

**3. Check, then hold.** Look at the text before you make a number of it. After that, hold the number between 1 and the last page.

```tsx
if (text === undefined || !/^[0-9]+$/.test(text)) return 1;
return Math.min(Math.max(Number(text), 1), last);
```

**4. The links.** `URLSearchParams` writes the query and makes signs such as `&` harmless. Set the hall only if there is one, then the page.

**5. No orders** is a case of its own. Without it the line would say `Page 1 of 0`.

Here a wrong page gets the nearest good one. Other sites answer 404 instead, so that search engines do not list endless empty pages. Both are fine, but decide it on purpose. For very long lists people often ask for "the next five after order 118" and not for a page number, because that stays right while new orders come in.

## Common mistakes

- **`Number(page) || 1`.** It catches `abc` and `0`. But `2.5` starts in the middle of a page, and `1e1` is ten.
- **`parseInt(page)`.** It reads as far as it can and forgets the rest: `2abc` and `2.5` both become 2.
- **Links with the page alone.** On the next page the hall is gone, and all orders are back.
- **The hall put into the link as it is.** In `hall=Dye & Print` the sign `&` begins a new key, so the hall is only `Dye`.

[[code-tabs]]
