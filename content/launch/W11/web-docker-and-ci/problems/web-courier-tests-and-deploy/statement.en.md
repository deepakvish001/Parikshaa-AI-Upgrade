On Thursday Nikhil put a new version onto the live server in Satara, by hand from his laptop. A test was red, he was in a hurry, and until the evening nobody could follow a parcel. From now on GitHub does it. **Finish `ci.yml`.** Today it only tries to run the tests, and they are red.

| Command | What it needs besides the code and `npm ci` |
|---|---|
| `npm test` | a MongoDB, at the address in `MONGO_URL` |
| `npm run deploy` | the server's key, in `DEPLOY_KEY`; it puts the code onto the live server |

- **Tests** run at every push to any branch, and at every pull request.
- **The database** is a service of the job, made from the image `mongo:8`, since the live server has version 8. In its container MongoDB listens on port `27017`.
- **Deploy** only when somebody has pushed to `main`, and only when the tests are green. A pull request never deploys.
- If the deploy goes wrong, the whole run is red.
- **The key** is kept in GitHub's store of secrets, under the name `DEPLOY_KEY`. It never stands in the file. Only `npm run deploy` may be able to read it: no other command, no action, and not the log.

Nothing is really run here. `ci.js` reads your file and prints what GitHub would do:

```
node ci.js push new-page
node ci.js push main "npm test"
```

The second line plays a day on which `npm test` is red. It ends with lines such as `live server: as before`.
