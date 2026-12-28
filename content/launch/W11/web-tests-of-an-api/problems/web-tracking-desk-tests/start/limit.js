// Loaded before your tests: a program that still runs after 3 seconds is ended.
const limit = setTimeout(() => {
  console.error("Still running after 3 seconds. A server that listens keeps the program alive.");
  process.exit(1);
}, 3000);
// This clock alone keeps nothing running.
limit.unref();
