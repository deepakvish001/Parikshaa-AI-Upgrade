## The idea

A login answers one question: may this person come in? When it says no, it should not explain. "We do not know this email" tells a stranger who is **not** here, and so also who is. For a housing society, a closed account even names an empty flat.

There are three places where the difference leaks: the words, the time, and the log.

## Step by step

**1. One answer.** Unknown email, wrong password, closed account: put the three cases into one `if` with one `return`. Three copies of the same answer soon become different, when somebody "improves" one of them.

**2. The same work.** If you answer at once for an unknown email, that answer comes much sooner, because no hash was made. A thief with a stopwatch reads it as clearly as words. So check the password against something in every case:

```js
const right = await matches(password, member?.hash ?? standIn);
```

`standIn` is a hash that belongs to nobody. Make it with `makeHash` when the server starts, so that it has today's cost. A hash copied into the code stays at the old cost when `COST` grows, and the difference is back.

**3. Decide after the work.** Look at `member`, `right` and `closed` only now. `!member` must stay in that `if`: whoever guesses the stand-in's password must still not get in.

**4. A silent log.** People type their password into the email box by mistake. So the log says that a login failed, not what was typed.

## Common mistakes

- Telling "closed" only to those who know the right password. Old passwords leak too, and the thief learns that this one was right and may open the person's other accounts.
- Making the stand-in anew inside each request and then checking it: two hashes for the stranger, one for the member.
- The same leak in other places. "This email has joined already" at sign-up and "no such email" at a forgotten password say it too. Real sites answer "we have sent you a mail" in both cases.

A real server also slows down whoever tries too often, and shows members when they last logged in. Time can never be made exactly equal, but one missing slow hash is the difference that can be heard across a network.

## The whole solution

[[code-tabs]]
