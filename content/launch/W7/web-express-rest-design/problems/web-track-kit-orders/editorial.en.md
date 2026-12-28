## The idea

When no answer comes, the phone cannot know what was lost: the order on its way in, or the answer on its way out. So it must send again, and a `POST` sent twice makes two orders. The cure is a name for the **attempt**, chosen by the caller. The server writes down what it did under that name, and does it once.

## Step by step

**1. Where a key lives.** A key belongs to a school. Two phones may both choose `order-one`, so the place in the `Map` is made of both:

```js
const place = JSON.stringify([school, key]);
```

**2. First the refusals.** No key and a wrong order are both `400`, and both come before anything is written down. So the key stays free, and the corrected order can use it.

**3. Is it the same order?** Keep `item` and `quantity` next to the key and compare them one by one. The text of the body would be a poor witness: `{"quantity": 5, "item": "bibs"}` is the same order with its fields the other way round. If they differ, two orders share one name by mistake. Answer `422`, or the school believes that the second one is on its way.

**4. Remember before you wait.** Saving takes 25 ms. If the key is written down only afterwards, a second request comes in between, finds nothing, and saves again. So write down the **promise** of the order, at once:

```js
first = { item, quantity, saving: saveOrder({ school, item, quantity }) };
sent.set(place, first);
```

Between looking and writing there is no `await`, so no other request can run there. Both requests then wait for the same promise and send the same order.

**5. If saving fails.** Then nothing was ordered. The `catch` takes the key out again, or every retry would get the old failure.

## Common mistakes

- **Remembering every answer, the `400` too.** The school mends its order and hears the old complaint for ever.
- **One `Map` for all schools with the key alone.** One school is told about another's order.
- **`await saveOrder` and only then `sent.set`.** All is well by hand, and wrong as soon as two arrive together.

At work the keys stand in the database, with a unique index on school and key, so that they outlive a restart and hold for several servers. They are thrown away after a day or so. Payment services such as Stripe and Razorpay offer this very idea to their callers. The school itself would come from a login, not from a header that anyone can write.

## The whole solution

[[code-tabs]]
