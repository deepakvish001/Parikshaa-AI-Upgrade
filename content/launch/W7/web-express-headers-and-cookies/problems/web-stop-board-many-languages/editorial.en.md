## The idea

A request brings more than its address. Its headers say who asks and what they would like. An answer has headers too, which say what was sent. `req.get` reads the first kind, `res.set` writes the second. To pick a language is a small bargain: the caller gives a list with wishes, we give a list of what we have.

## Step by step

**1. The screen's number.**

```js
const screen = req.get("X-Screen");
if (!screen) return res.status(400).json({ error: "Which screen is asking? Send X-Screen" });
res.set("X-Served-To", screen);
```

`!screen` is true for a missing header and for an empty one. The number is set at once, before we look for the stop. A header that is set stays set, so the `404` carries it too.

**2. The language.** In `hi-IN, en;q=0.5` the `q` says how much a language is wanted, from 0 to 1. Without a `q` it is 1. So the order in the text decides little, and we should not cut the text ourselves. Express does it:

```js
const language = req.acceptsLanguages("en", "hi", "mr") || "en";
```

It gives the best of our three, and matches `hi-IN` with our `hi`. If none is wanted it gives `false`, so we need `|| "en"`. If the header is missing, everything is welcome and the **first** of our list wins. That is why `en` stands first.

**3. Say what was sent.** `Content-Language` tells the screen which voice or font to use. At work one adds `Vary: Accept-Language` as well, so that a cache between us does not give one reader's language to another.

## Common mistakes

- **Taking the first two letters of the header.** `en;q=0.3, mr;q=0.9` wants Marathi and gets English.
- **Giving `Object.keys(board)` to Express.** The data has `hi` first, so a screen that asks for nothing gets Hindi.
- **Forgetting `false`.** `board[false]` is `undefined`: the board comes without a name, and `Content-Language` says `false`.
- **Setting `X-Served-To` in the last line.** The `404` has left before it.
- **Reading `req.headers["X-Screen"]`.** Node keeps the names in small letters, so this is always `undefined`. `req.get` takes any case.

## The whole solution

[[code-tabs]]
