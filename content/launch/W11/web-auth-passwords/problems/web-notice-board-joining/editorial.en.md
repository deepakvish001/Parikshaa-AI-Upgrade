## The idea

Two things come in, and they want opposite care. The **email** says who you are. People write it in many ways, so we bring it to one form. The **password** proves that it is you. We never touch it: every change makes some other password work too.

## Step by step

**1. Length, and nothing else.** Rules such as "one capital, one digit" do not help much. People answer them all in the same way, `Password1`, and thieves know it. Length helps: four or five words are long and easy to remember. The advice today is 15 characters or more when the password is the only thing asked for.

```js
if (length < SHORTEST) return `Use at least ${SHORTEST} characters. A few words with spaces are fine`;
```

**2. Say it when a password is too long.** Some limit is needed, or somebody sends a megabyte to keep the server busy. Good practice is to allow at least 64, we take 128. If you cut the end off in silence, the owner believes in a long password while a part of it opens the door.

**3. Count first, then hash as typed.** No `trim` anywhere near the password.

**4. One function for the email, used in both routes.** If only joining makes the email tidy, a person who joins as `Meera@Example.com` and writes it that way again at login is told that the password is wrong. Look for the member with the tidy email, keep the tidy email.

**5. Look for the email after the hash is ready.** While you wait for `makeHash`, somebody else may join with it.

## Common mistakes

- **A length rule at login.** It is not needed there, and members from before the new rule could not come in.
- **`.length` on other scripts and emoji.** It counts many emoji as 2. `[...password].length` counts each code point once.
- **Removing dots or `+` from an email.** At some mail services these are two people.

## At work

A real server also refuses passwords from lists that were stolen elsewhere, however long they are, keeps the email unique in the database itself, and sends a mail to see that the address is theirs. Whether an answer shows who is a member is the story of the next problem.

## The whole solution

[[code-tabs]]
