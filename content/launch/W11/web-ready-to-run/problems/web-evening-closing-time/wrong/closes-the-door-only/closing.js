// Closes the desk when the program is told to stop: the door, then the callers inside, then the database.
export function closeWhenTold(server, database, limitMs) {
  let closing = false;

  async function close() {
    if (closing) return;
    closing = true;
    setTimeout(() => process.exit(1), limitMs);

    const everyoneServed = new Promise((resolve) => server.close(resolve));
    await everyoneServed;
    await database.close();
    process.exit(0);
  }

  process.on("SIGTERM", close);
  process.on("SIGINT", close);
}
