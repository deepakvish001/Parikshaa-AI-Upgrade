export function createRunner() {
  const routes = [];

  // A first try: it finds one route and runs its first function, no more.
  function runner(req, res, next) {
    const route = routes.find((one) => one.method === req.method && one.path === req.url);
    if (route) return route.fns[0](req, res);

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
  }

  runner.use = (...args) => {
    // Nothing is kept yet.
  };
  runner.get = (path, ...fns) => {
    routes.push({ method: "GET", path, fns });
  };
  runner.post = (path, ...fns) => {
    routes.push({ method: "POST", path, fns });
  };

  return runner;
}
