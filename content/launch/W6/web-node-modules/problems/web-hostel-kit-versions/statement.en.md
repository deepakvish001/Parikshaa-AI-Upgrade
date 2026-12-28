Tenzin's office computer is to be set up again, and Tenzin asks which version of each package it will get. **Finish `kit.js`**, which reads three files and says so:

- `package.json`: the packages the kit asks for, each with a **range** of versions it accepts. Those under `dependencies` are needed to run the kit, those under `devDependencies` only while working on it.
- `package-lock.json`: the versions chosen last time. `npm ci` installs exactly these. The one for `@sarayu/room-map` is `packages["node_modules/@sarayu/room-map"].version`; longer paths are packages inside packages and not asked for here.
- `published.json`: all versions of each package, in the order they came out. A late repair of an old version may stand last.

`node kit.js` prints a line for each package, first `dependencies`, then `devDependencies`, in the order of `package.json`:

```
@sarayu/mess-bill ^1.2.0: npm ci 1.4.2, npm update 1.6.0
@sarayu/label-ink ~3.1.0: npm ci 3.1.1, npm update 3.1.4
@sarayu/token-queue 2.0.5: npm ci 2.0.5, npm update 2.0.5
@sarayu/room-map ^0.3.1: npm ci 0.3.1, npm update 0.3.6
@sarayu/menu-check ^4.0.0: npm ci 4.2.0, npm update 4.3.0
```

`npm update` takes the newest version that the range accepts:

| Range | Accepts |
|---|---|
| `^1.2.0` | `1.2.0` and newer, below `2.0.0` |
| `^0.3.1` | `0.3.1` and newer, below `0.4.0` |
| `~3.1.0` | `3.1.0` and newer, below `3.2.0` |
| `2.0.5` | only `2.0.5` |

The three parts are numbers: `1.10.0` is newer than `1.9.0`.

With `node kit.js --omit=dev`, `devDependencies` are left out. Either list may be missing; no packages, no lines.
