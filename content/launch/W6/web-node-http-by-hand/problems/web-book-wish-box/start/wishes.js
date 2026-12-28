const wishes = [];

function send(res, status, value) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(value));
}

// Called by server.js for GET /wishes and POST /wishes alone.
export async function handle(req, res) {
  send(res, 200, wishes);
}
