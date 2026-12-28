export function watchFeed(feed, print) {
  feed.setMaxListeners(0);
  feed.on("error", (error) => print(`feed error: ${error.message}`));
}

export function openScreen(feed, name, print) {
  let open = true;
  feed.on("level", (metres) => {
    if (open) print(`${name}: ${metres} m`);
  });
  feed.on("gate", (state) => {
    if (open) print(`${name}: gate ${state}`);
  });

  return function close() {
    open = false;
  };
}
