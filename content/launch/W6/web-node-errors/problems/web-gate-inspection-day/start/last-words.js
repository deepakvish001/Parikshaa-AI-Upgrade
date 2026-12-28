export function keepLastWords() {
  process.on("uncaughtException", (error) => {
    console.error(`something went wrong: ${error.message}`);
  });
}
