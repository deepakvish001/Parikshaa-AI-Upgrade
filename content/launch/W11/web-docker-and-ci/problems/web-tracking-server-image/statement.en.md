The tracking server of a courier company runs well on Asha's laptop in Bhopal. In the branches it does not: each machine has another Node. An **image** takes the server, its packages and the right Node to every branch as one piece. **Write `Dockerfile` and `.dockerignore`.** `project.js` lists the files in the folder.

- **Base:** the official `node` image, with a version that does not move: two numbers or more, such as `22.12`.
- **Folder:** everything lies in `/app`.
- **Packages:** `npm ci` installs them while the image is built. When only the code has changed, they are not installed again.
- **Code:** all of it. New folders come every month, and the `Dockerfile` must not need a change for them.
- **Port:** `4100` is exposed.
- **Start:** `node` runs `server.js`. To stop a container, Docker sends a signal to the program that was started first. This must be `node` itself, because `server.js` then saves the day's list.
- **`.dockerignore`:** `node_modules`, `.git` and `.env` stay on the laptop.

Nothing is really built here. `image.js` reads your two files and prints what Docker would make of them, for example:

```
packages: all
program: /app/server.js
stop signal goes to: node
```

`node image.js change server.js` prints what is built again when only that file has changed. The reader cannot know which Node versions exist.
