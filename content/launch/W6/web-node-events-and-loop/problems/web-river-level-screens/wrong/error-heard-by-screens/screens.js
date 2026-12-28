export function watchFeed() {}

export function openScreen(feed, name, print) {
  const showLevel = (metres) => print(`${name}: ${metres} m`);
  const showGate = (state) => print(`${name}: gate ${state}`);
  const showError = (error) => print(`feed error: ${error.message}`);
  feed.on("level", showLevel);
  feed.on("gate", showGate);
  feed.on("error", showError);

  return function close() {
    feed.off("level", showLevel);
    feed.off("gate", showGate);
    feed.off("error", showError);
  };
}
