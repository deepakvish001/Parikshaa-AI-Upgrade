The parcel API of a courier in Nagpur is written in TypeScript: `npm run build` makes `dist` from `src`, with the dev packages. This `Dockerfile` works. Before it goes to 40 branches, Farah left seven notes. **Change `Dockerfile` and `.dockerignore` until every note is answered.**

1. Build in one stage, run from another. The last one holds only the **production** packages, `dist` and the two package files. Nothing else, not even in an older layer.
2. Install with `npm ci`. A change in `src` alone must not install packages again, in any stage.
3. `NODE_ENV` is `production` in the image that runs.
4. The server must not run as root.
5. No secret inside. Removing `.env` afterwards is not enough; `SMS_KEY` is given when the container starts, never while building.
6. Docker says `unhealthy`, though the API answers. Ask `/health` on port `4300` with a program that the image has.
7. `.dockerignore`: every `node_modules`, `.git` and `.env` stays out, in whatever folder it lies.

As before, port `4300` is exposed and `node` runs `dist/server.js` and gets the stop signal itself.

Nothing is really built here: `image.js` reads your two files and prints what Docker would make of them. `node image.js change src/server.ts` prints what is built again when only that file changed. `project.js` lists the files; more will come.
