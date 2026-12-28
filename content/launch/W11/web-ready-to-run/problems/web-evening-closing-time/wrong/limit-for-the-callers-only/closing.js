// Closes the desk when the program is told to stop: the door, then the callers inside, then the database.
export function closeWhenTold(server, database, limitMs) {
  let closing = false;
  let underWay = 0;

  // A line with no question on it is let go. Without this it would hold the server for seconds.
  function dropIdleLines() {
    if (closing && underWay === 0) server.closeAllConnections();
  }

  server.on("request", (req, res) => {
    underWay += 1;
    res.once("close", () => {
      underWay -= 1;
      dropIdleLines();
    });
  });

  async function close() {
    if (closing) return;
    closing = true;
    const limit = setTimeout(() => process.exit(1), limitMs);

    const everyoneServed = new Promise((resolve) => server.close(resolve));
    dropIdleLines();
    await everyoneServed;
    clearTimeout(limit);
    await database.close();
    process.exit(0);
  }

  process.on("SIGTERM", close);
  process.on("SIGINT", close);
}
