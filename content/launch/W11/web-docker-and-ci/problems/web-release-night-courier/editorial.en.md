## The idea

A release that can only go forward is half a release. Plan the way back first, and ask at each step: if it breaks here, what runs, and who knows what ran before? Then two things follow. Every image keeps its own name for ever, so going back is a start, not a build. And the old version's name is written down before anything touches the server.

## Step by step

**1. A name for ever.** `latest` moves with every build; tomorrow nobody can say what it was. The commit does not move. One line serves both ways:

```yaml
env:
  VERSION: ${{ inputs.version || github.sha }}
```

After a push there is no input, so the commit is taken.

**2. Ask before you touch.** A step hands a text on by writing it to a file:

```yaml
      - name: Remember what runs now
        id: before
        run: echo "version=$(./ops/running.sh)" >> "$GITHUB_OUTPUT"
```

After `start.sh` the same question would name the new version.

**3. Build only after a push.** `if: github.event_name == 'push'` stands at this one step. Everything else is the same for both ways, so it needs no second job.

**4. The way back.**

```yaml
      - name: Put the old version back
        if: failure()
        run: ./ops/start.sh "${{ steps.before.outputs.version }}"
```

`failure()` lets the step run after a red one. It repairs the server and not the run, which stays red. That is what we want. After a failed build it starts the version that runs already, and nothing changes.

**5. One at a time.** `concurrency: release` gives all runs with this name one place at the server. The next one waits, and so its question "what runs now?" gets a true answer.

## Common mistakes

- **`github.event.before` as the old version.** It is the commit before, not the version that ran. After two bad nights in a row it brings back the first bad one.
- **`cancel-in-progress: true`.** Good for tests. Here it can stop a run between "start" and "put back".
- **`continue-on-error` at the question.** The old version comes back, the run is green, and nobody hears of it.

Tell the interviewer what this cannot do: a database that the new version has changed does not go back with the image. Such a change must suit both versions.

## The whole solution

[[code-tabs]]
