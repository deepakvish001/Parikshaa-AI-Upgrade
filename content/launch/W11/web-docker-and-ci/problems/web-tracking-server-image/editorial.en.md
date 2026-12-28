## The idea

A `Dockerfile` is a list of steps, and Docker keeps the result of each one. On the next build it takes the kept results from the top, until it comes to a step whose files have changed. From there on it does everything again. So ask of every line: how often does this change? What changes rarely goes up, what changes daily goes down.

## Step by step

**1. A base that stands still.** `node:latest` and `node:22` are names that move to a newer image. With `node:22.12-slim` a build next month starts from the same Node. `slim` is the same Node with fewer extra programs.

**2. The package files alone, then the install.**

```dockerfile
COPY package.json package-lock.json ./
RUN npm ci
```

`npm ci` needs both files and installs exactly what the lock file says. It has not seen `server.js` yet, so a change there cannot disturb it.

**3. Then the code.** `COPY . .` takes the whole folder, next month's too. For that very reason it needs `.dockerignore`: without it, the laptop's `node_modules` would be laid over the fresh ones, and `.env` would travel to every branch.

**4. The start as a list.**

```dockerfile
CMD ["node", "server.js"]
```

`CMD node server.js` starts `/bin/sh`, and the shell starts `node`. The stop signal, `SIGTERM`, goes to the shell, which need not hand it on. After ten seconds Docker kills everything, and the day's list is lost. With `["npm", "start"]` npm stands in between in the same way.

As the first program in a container, `node` must also listen for the signal: `process.on("SIGTERM", …)`. Without it, nothing happens until those ten seconds are over.

## Common mistakes

- **Single quotes in the list.** `['node', 'server.js']` is not JSON. Docker takes it as text for a shell.
- **A `#` behind a step.** A comment needs a line of its own.
- **Taking `EXPOSE` for opening the port.** It is a note for people. The port is opened at the start: `docker run -p 4100:4100`.

## The whole solution

[[code-tabs]]
