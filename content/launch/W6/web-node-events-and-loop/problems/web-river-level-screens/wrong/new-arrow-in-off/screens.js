export function watchFeed(feed, print) {
  feed.on("error", (error) => print(`feed error: ${error.message}`));
}

export function openScreen(feed, name, print) {
  feed.on("level", (metres) => print(`${name}: ${metres} m`));
  feed.on("gate", (state) => print(`${name}: gate ${state}`));

  return function close() {
    feed.off("level", (metres) => print(`${name}: ${metres} m`));
    feed.off("gate", (state) => print(`${name}: gate ${state}`));
  };
}
