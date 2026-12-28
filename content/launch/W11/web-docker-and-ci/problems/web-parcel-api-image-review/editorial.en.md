## The idea

An image grows with every step, and nothing in it ever goes away. `RUN rm .env` hides the file in the newest layer; in the layer below, anyone who has the image can still read it. So do not clean up. Begin again from a clean image, and carry over only what the server needs.

## Step by step

**1. The build stage** may be as heavy as it likes. It has the compiler, the sources and the dev packages, and none of it is shipped:

```dockerfile
FROM node:22.14-slim AS build
```

**2. The last stage** starts with an empty folder. The packages come first, without those for development, and only then the result:

```dockerfile
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
```

The order matters here too. `dist` changes with every line of code, and whatever stands below it is done again.

**3. Variables and the user** do not cross over to a new stage, so set them in the last one. `ENV NODE_ENV=production` in the build stage would even hurt: `npm ci` would leave out the compiler. The `node` image already has a user named `node`. `USER` stands after the install, because `/app` belongs to root.

**4. Secrets.** `ENV` stays in the image, and the value of an `ARG` can be read in its history. Give the key at the start: `docker run --env-file office.env`. If the build itself needs a secret, `RUN --mount=type=secret` shows it to one step only.

**5. The health check** runs inside the container. `slim` has no `curl`, so every question failed. `node` is surely there. The command must end with 0 when all is well and with 1 when not, so look at `r.ok` too, not only at whether an answer came.

**6. `.dockerignore`** reads patterns from the top folder. `.env` means only the one at the top; `**/.env` means every one.

## Common mistakes

- **`COPY --from=build /app ./`.** Two stages, and everything is back in.
- **`npm prune --omit=dev` in the same stage.** The dev packages stay in the layer below. In the build stage it is fine, if you then copy `node_modules` from there.

## The whole solution

[[code-tabs]]
