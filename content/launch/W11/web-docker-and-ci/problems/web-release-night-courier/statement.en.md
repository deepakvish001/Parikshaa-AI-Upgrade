In Hubballi the parcel server gets its new version at night. Twice this month it started and never got ready. Both times Girish was called out of bed, and nobody knew which version had run before. **Rewrite `release.yml`** so that the night looks after itself.

Four scripts lie next to the code. `NAME` is the name of a version:

| Script | What it does |
|---|---|
| `./ops/build.sh NAME` | builds an image of the code and puts it into the store under this name |
| `./ops/start.sh NAME` | starts that image in place of the version that runs. If it is not in the store, the script fails and changes nothing |
| `./ops/ready.sh` | asks `/ready` for up to a minute, and fails if the version that runs does not get ready |
| `./ops/running.sh` | prints the name of the version that runs |

1. **A push to `main`** builds one image, named by its commit (`github.sha`), starts it and sees that it gets ready. A push to another branch builds and changes nothing.
2. **By hand**, with `workflow_dispatch` and the required input `version`, somebody goes back to an older version. It is started from the store and must get ready too. Nothing is built.
3. **If the started version does not get ready**, by either way, the version that ran before is started again. The run is red all the same, so that somebody looks in the morning.
4. **If the build fails**, the run is red and the server keeps its version.
5. **Two events at the same moment:** the second waits until the first has ended. Neither is cut off.

Nothing is really run here. `project.js` holds four nights: `good`, `bad`, `back` and `busy`. `node night.js bad` plays one of them and ends with lines such as:

```
push 8d2f6b1: red
running: 3c9e0a7, ready
```
