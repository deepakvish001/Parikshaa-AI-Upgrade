import { app } from "./app.js";

// The only file that listens. On Sundays another file takes its place.
app.listen(process.env.PORT, () => console.log("The counter is open"));
