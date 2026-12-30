// The server. It is finished: read it, but the work is in parse.js and run.js.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { QueryError } from "./errors.js";
import { parse } from "./parse.js";
import { run } from "./run.js";

const tables = JSON.parse(readFileSync("tables.json", "utf8"));

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  try {
    if (req.method === "POST" && req.url === "/query") {
      const { sql } = await bodyOf(req);
      const { columns, rows } = run(parse(sql), tables);
      return send(200, { columns, rows });
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    if (error instanceof QueryError) return send(400, { error: error.error, at: error.at, word: error.word });
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
