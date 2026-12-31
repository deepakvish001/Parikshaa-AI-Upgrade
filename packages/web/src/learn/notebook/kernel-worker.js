// The notebook's Python, in a worker of the notebook's frame (public/notebook-frame.html), which the learner's code can fill
// or loop in without stopping any page. It is sent to the frame as text (kernel.ts) and has no network at all: the
// frame's policy refuses every request, and the files Pyodide asks for are the ones the page sent along.
"use strict";
(() => {
  const held = new Map();
  let python = null;
  let running = null;
  let line = Promise.resolve();
  const tell = (message) => self.postMessage(message);
  const nameOf = (url) => String(typeof url === "string" ? url : (url.url ?? url)).split(/[?#]/)[0].split("/").pop();
  const typeOf = (name) => (name.endsWith(".wasm") ? "application/wasm" : name.endsWith(".json") ? "application/json" : "application/octet-stream");

  self.fetch = async (url) => {
    const name = nameOf(url);
    const bytes = held.get(name);
    if (bytes === undefined) throw new TypeError("A notebook has no network");
    held.delete(name);
    return new Response(bytes, { status: 200, headers: { "content-type": typeOf(name) } });
  };
  const hold = (files) => {
    for (const [name, bytes] of files) held.set(name, bytes);
  };
  const take = (name) => {
    const bytes = held.get(name);
    held.delete(name);
    return bytes;
  };
  const script = (name) => URL.createObjectURL(new Blob([take(name)], { type: "text/javascript" }));
  const quiet = { messageCallback() {}, errorCallback(text) { throw new Error(text); } };

  // The first import of these takes seconds: here, while the page says what is coming, and not in the learner's cell.
  const warm = (packages) => {
    if (packages.includes("pandas")) python.runPython("import pandas");
    if (packages.includes("scikit-learn")) python.runPython("import sklearn.linear_model");
  };

  async function start({ files, packages, kernel, data }) {
    const at = performance.now();
    hold(files);
    importScripts(script("pyodide.js"));
    const { default: createPyodideModule } = await import(script("pyodide.asm.mjs"));
    // No such address: every file under it is answered by `fetch` above.
    const base = "https://python.invalid/";
    python = await self.loadPyodide({ indexURL: base, packageBaseUrl: base, lockFileContents: new TextDecoder().decode(take("pyodide-lock.json")), createPyodideModule });
    tell({ kind: "step", step: "packages" });
    await python.loadPackage(packages, quiet);
    for (const [name, bytes] of data) python.FS.writeFile(`/home/pyodide/${name}`, new Uint8Array(bytes));
    python.FS.writeFile("/home/pyodide/../notebook_kernel.py", kernel);
    python.runPython("import sys; sys.path.insert(0, '/home'); import notebook_kernel");
    const module = python.pyimport("notebook_kernel");
    module.begin((what) => tell({ kind: "say", n: running, what: JSON.parse(what) }));
    warm(packages);
    tell({ kind: "up", ms: Math.round(performance.now() - at) });
    self.notebook = module;
  }

  async function run({ n, source }) {
    running = n;
    const at = performance.now();
    const done = JSON.parse(await self.notebook.run(source, n));
    tell({ kind: "done", n, fine: done.fine, variables: done.variables, ms: Math.round(performance.now() - at) });
    running = null;
  }

  async function add({ files, packages }) {
    hold(files);
    await python.loadPackage(packages, quiet);
    warm(packages);
    tell({ kind: "added" });
  }

  const doerOf = (kind) => {
    switch (kind) {
      case "start":
        return start;
      case "run":
        return run;
      case "add":
        return add;
      default:
        return null;
    }
  };
  self.onmessage = ({ data, origin }) => {
    // Only the page that made a worker can post to it, and such a message has no origin.
    const doer = origin === "" ? doerOf(data.kind) : null;
    if (doer === null) return;
    line = line.then(() => doer(data)).catch((error) => tell({ kind: "down", why: String(error?.message ?? error).slice(-600) }));
  };
})();
