## The idea

A workflow answers three questions. When does it start? On which machine? Which steps, one after the other? The machine is new each time and knows nothing: no code, no packages, not your Node. So each step makes what the next one needs. That alone gives you the order.

## Step by step

**1. When.** `on` is a map with one entry for each event:

```yaml
on:
  push:
    branches: [main]
  pull_request:
```

`pull_request` stands there with nothing under it: no filter, so every pull request counts. The colon stays, since it is a key like the other. If you wrote `branches` under it, that would be the branch the change wants to go **into**.

**2. The machine gets ready.** `actions/checkout` brings the code. `actions/setup-node` brings the right Node, the same one as on the server. `npm ci` takes exactly the versions in `package-lock.json`, while `npm install` may take newer ones.

**3. The checks.** One command, one step:

```yaml
      - name: Types
        run: npm run types
      - name: Tests
        run: npm test
```

Nobody has to write "stop when it is red". A command that ends with an exit code other than 0 makes its step red, and a step runs only when everything before it was green. Quick checks come first, so that you hear of a mistake sooner.

## See it red once

A check that has never been red has proved nothing. Play it: `node ci.js push main "npm run types"`. Then look at the list. Which step is red, and what was skipped after it?

## Common mistakes

- **All commands in one `run: |`.** It stops at the right place, but the list says only that "Checks" is red. You have to read the log to learn more.
- **`continue-on-error: true`, or `|| true`, "until the types are clean".** The run is green from then on, whatever the types say, and nobody looks again.
- **`on: [push, pull_request]`.** A push to a branch with an open pull request then runs everything twice.
- **Tabs.** YAML refuses them.

At work there is one more switch. In the settings of the repository, a rule for `main` can demand that this job is green before anybody merges. Without it a red cross is only advice.

## The whole solution

[[code-tabs]]
