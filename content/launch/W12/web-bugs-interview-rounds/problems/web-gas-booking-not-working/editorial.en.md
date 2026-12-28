## What I saw first

Four words, and they are not even true: my own booking went through. So the first question is not "what is broken" but "**for whom**". The log can answer that.

I went down it and wrote two lists. `201` on a booking: 52134, 52199, 417, 61002. Refused: 0417, 0093, 52210, and a cancel by 60118. One line is honest: 52199 had two digits of the phone the wrong way round, was refused at once, and booked a minute later.

The others have one thing in common, and Rekha heard it twice: *my name comes, then it says no connection.* The first form knows them, the second does not. So the people are in the data, and the search itself works.

## What I asked next

What did the refused people type that the lucky ones did not?

- 0417 and 0093 begin with a zero: numbers from the time before the computer.
- 52210 has an ordinary number, but the phone is `+91 ..067`. At 11:36 `0940..119` is refused, and the same phone without its zero passes 38 seconds later.

Two kinds of people, one place between the first form and the second: `forms.js`.

## Where it was

```js
const consumerNo = Number(body.consumerNo);                      // "0417" becomes 417
const phone = String(body.phone ?? "").replace(/[\s-]/g, "");   // "+919811452067" stays whole
```

`connectionForm` takes the digits as text and the last ten of the phone. `bookingForm` was written on another day and cleans the same two fields in its own way. A consumer number looks like a number and is a **name**: nobody adds or multiplies it, and its zeros mean something.

## The repair

One reader for both forms. The second asks the first and adds only what is its own:

```js
const who = connectionForm(body);
if (who.error) return who;
```

Booking and cancelling both use `bookingForm`, so both are mended.

## Why the smaller repairs are not enough

- **Zeros put back up to four places** make `417` into `0417`, and a home that could book yesterday no longer can.
- **Comparing as amounts** makes 0288 and 288 one home. They share a phone, so grandmother gets the cylinder of her grandson.
- **Only the zeros**: the calls at 10:20 and 12:05 look the same and have two causes.
- **Only the booking route**: the refused cancel at 11:36 is in the log too.

## How to see it sooner

When a report is short, sort the log into those it works for and those it does not, and look for the difference. And try the app with their data, never with your own.

## The whole solution

[[code-tabs]]
