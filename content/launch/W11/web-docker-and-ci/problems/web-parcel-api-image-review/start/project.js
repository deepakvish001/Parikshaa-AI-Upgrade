// What lies in the folder of the parcel API. The reader knows only this list.
export const project = {
  files: [
    "package.json", "package-lock.json", "tsconfig.json", "src/server.ts", "src/routes/bookings.ts", "test/bookings.test.ts",
    "README.md", ".env", ".git/HEAD", "node_modules/express/index.js",
  ],
  secret: [".env"],
  port: 4300,
  health: "/health",
  scripts: { build: "tsc", start: "node dist/server.js", test: "node --test" },
  // What npm run build needs beside the dev packages, and what it makes from what.
  build: {
    needs: ["tsconfig.json"],
    makes: [
      ["src/server.ts", "dist/server.js"],
      ["src/routes/bookings.ts", "dist/routes/bookings.js"],
    ],
  },
};
