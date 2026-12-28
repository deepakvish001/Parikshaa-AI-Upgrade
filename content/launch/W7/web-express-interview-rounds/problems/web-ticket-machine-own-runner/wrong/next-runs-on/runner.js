export function createRunner() {
  const steps = [];

  function runner(req, res, done = (error) => finish(res, error)) {
    let at = 0;
    next();

    // Goes one step on each time it is called.
    function next(error) {
      if (res.writableEnded) return;

      while (at < steps.length && !fits(steps[at], req, error)) at += 1;
      if (at === steps.length) return done(error);

      const { fn, cut } = steps[at];
      at += 1;
      const whole = req.url;
      if (cut) req.url = withoutPath(whole, cut);
      const goOn = (problem) => {
        req.url = whole;
        next(problem);
      };

      call(error ? () => fn(error, req, res, goOn) : () => fn(req, res, goOn), (problem) => {
        if (res.writableEnded) console.error(problem);
        else goOn(problem);
      });
    }
  }

  runner.use = (...args) => {
    const path = typeof args[0] === "string" ? args.shift() : null;
    for (const fn of args) steps.push({ fn, cut: path, fitsPath: (asked) => !path || isUnder(asked, path) });
  };
  const route = (method) => (path, ...fns) => {
    for (const fn of fns) steps.push({ fn, method, fitsPath: (asked) => asked === path });
  };
  runner.get = route("GET");
  runner.post = route("POST");

  return runner;
}

// `await` brings a throw and a rejected promise to one place.
async function call(work, onError) {
  try {
    await work();
  } catch (problem) {
    onError(problem);
  }
}

function fits({ fn, method, fitsPath }, req, error) {
  const takesErrors = fn.length === 4;
  if (takesErrors !== Boolean(error)) return false;
  if (method && method !== req.method) return false;
  return fitsPath(req.url.split("?")[0]);
}

const isUnder = (asked, path) => asked === path || asked.startsWith(`${path}/`);

function withoutPath(url, path) {
  const rest = url.slice(path.length);
  return rest.startsWith("/") ? rest : `/${rest}`;
}

function finish(res, error) {
  if (error) console.error(error);
  if (res.headersSent) return res.end();
  res.writeHead(error ? 500 : 404, { "content-type": "application/json" });
  res.end(JSON.stringify({ error: error ? "Something went wrong" : "Not found" }));
}
