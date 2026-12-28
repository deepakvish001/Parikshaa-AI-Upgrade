export function createRunner() {
  const steps = [];

  function runner(req, res, done = (error) => finish(res, error)) {
    runFrom(0);

    // Finds the next step that fits and gives it its own `next`.
    function runFrom(start, error) {
      if (res.writableEnded) return;

      const at = steps.findIndex((step, i) => i >= start && fits(step, req, error));
      if (at === -1) return done(error);

      const { fn, cut } = steps[at];
      const whole = req.url;
      if (cut) req.url = withoutPath(whole, cut);

      let passedOn = false;
      const next = (problem) => {
        if (passedOn) throw new Error("next() was called twice by one function");
        passedOn = true;
        req.url = whole;
        runFrom(at + 1, problem);
      };

      call(error ? () => fn(error, req, res, next) : () => fn(req, res, next), (problem) => {
        // It has passed on, or answered: its error can only be written down.
        if (passedOn || res.writableEnded) console.error(problem);
        else next(problem);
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
