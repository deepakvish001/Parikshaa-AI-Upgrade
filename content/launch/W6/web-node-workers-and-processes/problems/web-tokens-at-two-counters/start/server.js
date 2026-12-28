import cluster from "node:cluster";

// node server.js starts one process, the office. Each cluster.fork() starts this file
// again in a process of its own, and that one is a counter.
if (cluster.isPrimary) {
  const { openOffice } = await import("./office.js");
  openOffice();
} else {
  await import("./counter.js");
}
