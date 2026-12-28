A housing society keeps a register for its residents' login. Today `seal.js` makes a fast hash of the password, without any salt. **Write `makeSeal(password)` in `seal.js`** so that a stolen register is of little use. It gives a promise of the text that is kept in place of the password:

`scrypt$1024$8$1$<salt>$<hash>`

- The kind is `scrypt`. The cost is `1024`, the block size `8`, the parallelization `1`. This cost is small, for practice.
- The salt is 16 random bytes, new **for each call**, also when two people choose the same password.
- The hash is the 32 bytes that `scrypt` from `node:crypto` makes from the password, that salt and those numbers.
- Salt and hash are written as `base64url`.
- Nobody else has to wait while a hash is made: the server goes on with its other work.

The rest is given: `POST /residents` with `flat`, `name` and `password` answers `201`, `POST /login` with `flat` and `password` answers `200` or `401`, and `check.js` reads your text at login.

Two more addresses are there for trying things out. `GET /practice/register` shows what a thief could see:

```json
[{"flat": "B-210", "kind": "scrypt", "cost": 1024, "blockSize": 8, "parallelization": 1, "saltBytes": 16, "hashBytes": 32, "othersWithThisHash": 0, "othersWithThisSalt": 0}]
```

`GET /practice/gate` makes one hash and counts how often the society's gate could open meanwhile: `{"gateOpened": 974}`. Any number from 1 up is right.

The server uses `express` and listens on `process.env.PORT`.
