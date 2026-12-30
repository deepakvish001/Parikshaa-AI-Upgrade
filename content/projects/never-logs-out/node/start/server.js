// The server. It is finished: read it, but the work is in sessions.js.
import { createServer } from "node:http";
import { mail } from "./mail.js";
import { members } from "./members.js";
import { Sessions } from "./sessions.js";

const STATUS = { wrong_login: 401, log_in_first: 401, wrong_password: 403, no_such_email: 404 };

// This clock stands still. Only POST /clock moves it, so nobody has to wait half an hour.
let time = Date.parse("2026-08-03T04:30:00Z");

const sessions = new Sessions({ members, mail, now: () => time });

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
  const answer = (right, out) => send(out.error === undefined ? right : (STATUS[out.error] ?? 500), out);
  try {
    const asked = await bodyOf(req);
    const page = `${req.method} ${req.url}`;
    if (page === "POST /clock") {
      time += asked.ms;
      return send(200, {});
    }
    if (page === "POST /login") return answer(200, sessions.login(asked));
    if (page === "POST /forgot") return answer(202, sessions.forgot(asked.email));

    // Everything below is for somebody who is logged in.
    const session = sessions.find(/^Bearer ([\w-]+)$/.exec(req.headers.authorization ?? "")?.[1]);
    if (session === undefined) return answer(200, { error: "log_in_first" });
    if (page === "GET /me") return answer(200, { name: members.name(session.email), device: session.device });
    if (page === "GET /devices") return answer(200, sessions.devices(session));
    if (page === "POST /logout") return answer(200, sessions.logout(session));
    if (page === "POST /logout-everywhere") return answer(200, sessions.logoutEverywhere(session));
    if (page === "POST /password") return answer(200, sessions.changePassword(session, asked));
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
