## The idea

With a shared secret, whoever can check a pass can also make one. That is fine while one server does both. Here one office signs and many places check, so there are two keys: the private one makes a signature, the public one only looks at it.

A good signature says **who wrote** the pass. It does not say that the pass is meant for **you**. A gate has to ask four things: is it signed our way, by whom was it given, for which place, and is it still good.

## Step by step

**1. The server names the algorithm.** `algorithms: ["RS256"]` fixes it. The header of a pass also has a field `alg`, but the sender wrote it. The old code asked the visitor how they would like to be checked.

**2. Who gave it?** `issuer` compares `iss`. One key often signs for several offices, and then the signature alone cannot tell them apart.

**3. For which place?** `audience` compares `aud`. By the standard it may be one text or a list, and the package knows both.

**4. Until when?** Our own clock, and no pass without an end, as in the last problem.

## What a thief would try

- **`alg` is `none`.** No signature, and the pass says that this is how it should be. Code that obeys lets it in.
- **`HS256` with the public key.** This is the clever one. `HS256` needs a secret text that both sides know. The thief takes the public key's text as that secret. If the gate reads `HS256` in the header and also uses its key text, both get the same signature. A gate that knows only `RS256` never gets that far.
- **A real pass for another place.** Nothing in it is false. Only `aud` stops it.

## Common mistakes

- **Refusing `none` and no more.** A list of what is forbidden always misses something. Name the one thing that is allowed.
- **`aud.includes("gate")` on a text.** Then `back-gate` fits too, because it contains the word.
- **`aud === "gate"`.** An honest pass for two places is refused.

At work the office publishes its public keys at an address, and the package `jose` fetches them and changes with them when the office takes a new pair.

## The whole solution

[[code-tabs]]
