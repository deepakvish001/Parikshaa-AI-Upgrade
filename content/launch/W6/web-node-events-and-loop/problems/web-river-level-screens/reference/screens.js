export function watchFeed(feed, print) {
  feed.on("error", (error) => print(`feed error: ${error.message}`));
}

export function openScreen(feed, name, print) {
  const showLevel = (metres) => print(`${name}: ${metres} m`);
  const showGate = (state) => print(`${name}: gate ${state}`);
  feed.on("level", showLevel);
  feed.on("gate", showGate);

  return function close() {
    feed.off("level", showLevel);
    feed.off("gate", showGate);
  };
}
