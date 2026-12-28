On Monday a change went into `main`, and no counter in Karad could print a slip. A test would have found the mistake, but nobody had run the tests. From now on GitHub runs them. **Finish `ci.yml`.** At work it lies in `.github/workflows/`.

**When:** at every push to `main`, and at every pull request, whatever branch it wants to go into. A push to any other branch starts nothing.

**What**, in this order, each in a step of its own:

| What | How |
|---|---|
| Get the code | `uses: actions/checkout@v7` |
| Set up Node 22 | `uses: actions/setup-node@v7`, `with` a `node-version` |
| Install the packages | `npm ci` |
| Check the types | `npm run types` |
| Run the tests | `npm test` |
| Build | `npm run build` |

When a step is red, the build does not run, and the whole run is red. The list of steps shows at once which command it was.

**The form.** The given file works already. `on` says when, `jobs` holds one job, and `steps` is its list. A step has a `run`, which is a command, or a `uses`, which is a ready-made action. Indent with spaces.

Nothing is really run here. `ci.js` reads your file and prints what GitHub would do:

```
node ci.js pull_request main
node ci.js push main "npm test"
```

The second line plays a day on which `npm test` is red. Commands that are not in the table are taken to go well.
