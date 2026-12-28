## The idea

Before, whoever wanted the bill had to know where its file lies. With a package they know only a name. `package.json` is the promise between the two sides: what is outside stays, what is inside may change any day.

## The card, line by line

**`name` and `version`.** The name is what others write after `from`. The part after `@` is a scope, the family it belongs to. The version has three numbers: the first grows when old users must change something, the second for something new, the third for a repair.

**`exports`.** A list of doors. The left side is what others write, with `.` for the bare name. The right side is the file behind it:

```json
"exports": {
  ".": "./src/bill.js",
  "./rates": "./src/rates.js"
}
```

What has no door cannot be imported by name. So Raju may rename `round.js` tomorrow, and nobody outside notices. Files inside the package still import each other with `./` as before.

**`scripts`.** Short names for commands that nobody wants to remember. `npm run full-month` runs one, and so does `node --run full-month`. The second starts faster, because npm itself does not start, but it skips the extra `prefull-month` and `postfull-month` scripts that npm looks for. For `start` and `test` npm has a shorter form: `npm start`, `npm test`.

**`engines`.** Which Node the code was made for. `>=22` means 22 and all that come later. npm only warns when it does not fit, unless the setting `engine-strict` is on.

## Common mistakes

- **`main` alone.** It is the older field and names one file, but it closes nothing, and a package cannot import itself through it.
- **`"./*": "./src/*.js"`.** One line and both paths work, but so does `round`. Then somebody uses it, and you can never change it in peace.
- **`^22.0.0` for "or newer".** The `^` stays inside 22, so Node 26 is turned away.
- **A script without `node`.** A script is a whole command line. `desk.js` alone is no command.

At work, a new teammate opens `package.json` first: the scripts show how to start and test the project. A project that is never to be published also gets `"private": true`.

## The whole solution

[[code-tabs]]
