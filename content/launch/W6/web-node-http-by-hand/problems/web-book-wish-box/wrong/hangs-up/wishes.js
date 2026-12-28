const LIMIT = 500; // bytes
const wishes = [];

function send(res, status, value) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(value));
}

// The body as text, or null if it is longer than the limit.
async function readBody(req) {
  const pieces = [];
  let size = 0;
  for await (const piece of req) {
    size += piece.length;
    if (size > LIMIT) {
      req.destroy();
      return null;
    }
    pieces.push(piece);
  }
  // A letter may be cut between two pieces, so join the bytes first.
  return Buffer.concat(pieces).toString("utf8");
}

function readWish(text) {
  let sent;
  try {
    sent = JSON.parse(text);
  } catch {
    return null;
  }
  const isText = (value) => typeof value === "string" && value !== "";
  // null is JSON too, and has no fields: hence the ?.
  if (!isText(sent?.title) || !isText(sent.author)) return null;
  return { title: sent.title, author: sent.author };
}

// Called by server.js for GET /wishes and POST /wishes alone.
export async function handle(req, res) {
  if (req.method === "GET") return send(res, 200, wishes);

  const text = await readBody(req);
  if (text === null) return send(res, 413, { error: "At most 500 bytes, please" });
  const wish = readWish(text);
  if (wish === null) return send(res, 400, { error: "A wish is JSON with a title and an author" });

  const kept = { id: wishes.length + 1, ...wish };
  wishes.push(kept);
  send(res, 201, kept);
}
