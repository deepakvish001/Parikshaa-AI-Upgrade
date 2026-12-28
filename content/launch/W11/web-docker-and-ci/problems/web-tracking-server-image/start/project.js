// What lies in the folder of the tracking server. The reader knows only this list.
export const project = {
  files: [
    "package.json", "package-lock.json", "server.js", "routes/parcels.js", "test/parcels.test.js", "README.md",
    ".env", ".git/HEAD", "node_modules/express/index.js",
  ],
  secret: [".env"],
  port: 4100,
  scripts: { start: "node server.js", test: "node --test" },
};
