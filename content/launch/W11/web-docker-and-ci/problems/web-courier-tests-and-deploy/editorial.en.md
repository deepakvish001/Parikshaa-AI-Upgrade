## The idea

There are two pieces of work here, and they deserve different trust. The tests run code that anybody may have written, in a pull request too. The deploy holds the key to the live server. So they become two jobs: the first runs always and knows no secret, the second runs rarely and only after the first.

## Step by step

**1. The database beside the tests.** A service is a container that GitHub starts before your steps and throws away after them:

```yaml
    services:
      mongo:
        image: mongo:8
        ports:
          - 27017:27017
```

Your steps run on the machine itself, not in a container. For them the database is at `localhost`, and only because `ports` opens the way: left the port of the machine, right the one in the container. The name `mongo` works as an address only when the job itself runs in a container. Give the address by `env`, so that the tests work on a laptop with another one.

**2. A second job.** `needs: tests` makes it wait, and skips it when the tests are red. It gets a new machine, so it needs the code and `npm ci` once more.

**3. Who may deploy?**

```yaml
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
```

You need not write `success()`: GitHub adds it as long as your `if` names no status function. With `always()` in it, red tests would hold nobody back.

**4. The key.** `${{ secrets.DEPLOY_KEY }}` reads the store. Where the `env` stands decides who sees it. Under the step, only this step does. Under the job, `npm ci` does as well, and that may run scripts from hundreds of packages that you have never read.

## Common mistakes

- **`contains(github.ref, 'main')`.** The branch `main-gate-page` deploys too. Compare the whole name.
- **`echo` of the key, "only to check".** GitHub puts `***` in its place, but only while it is written letter for letter. Turned into base64, it stands there for all to read.
- **Leaving `ports` out.** The database runs, and nobody answers at `localhost`.

Two things to add at work. A health check in the service's `options` lets the steps wait until the database answers. And a `concurrency` group stops two deploys from meeting each other.

## The whole solution

[[code-tabs]]
