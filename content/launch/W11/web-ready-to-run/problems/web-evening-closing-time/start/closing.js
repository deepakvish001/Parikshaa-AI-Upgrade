// Closes the desk when the program is told to stop.
export function closeWhenTold(server, database, limitMs) {
  process.on("SIGTERM", () => {
    process.exit(0);
  });
}
