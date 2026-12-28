## The door matters more than the room

When paying a claim breaks, someone complains within the hour. When **anyone** can pay a claim, nobody complains, and the money is gone. So the refusals need tests more than anything else, and they are the ones people forget: nobody sees them while trying the app by hand.

## Four questions, in order

An API asks them one after another, and each has its own status:

- **401:** who are you? No token, or a token of nobody.
- **403:** I know you, but may you do this?
- **404:** is the thing there?
- **400:** can I use what you sent?

For each one write down who asks and for what. "Some error came" is not enough: a page that gets 401 sends the person to log in, and with 403 that would not help. So compare with the exact number.

401 has two cases. An app that only looks whether a token **is there** passes the first and lets a token of nobody in. A small table runs the same test for both:

```js
for (const token of [undefined, "phone-of-nobody"]) {
  test(`${token} is refused`, async () => {
    assert.equal((await ask("GET", "/claims", token)).status, 401);
  });
}
```

## Then look whether something happened

The status is only what the app **says**. It may mark the claim as paid and then answer 403. The refused answer does not show it, so ask again as someone who may see:

```js
assert.equal((await ask("POST", `/claims/${id}/pay`, CUSTOMER)).status, 403);
const [claim] = (await ask("GET", "/claims", STAFF)).body;
assert.equal(claim.status, "open");
```

It is the same for the 400: after a claim of 0 rupees the list must still be empty.

This is easy because `beforeEach` opens a new office for every test. The list holds only what this test has put there.

## Common mistakes

- **Only the status.** The answer is polite, and the claim is paid.
- **The words of the error.** `"Only for staff"` may be put in better words tomorrow. The number is the promise.
- **`assert.rejects` around `fetch`.** `fetch` does not reject for 403. It gives an answer with that status, and rejects only when no answer comes.

## The whole solution

[[code-tabs]]
