import { get } from "node:http";
import { gunzipSync } from "node:zlib";

// Asks this server itself, as a phone would, and says in plain numbers what came over the line.
export function look(path, accept, body) {
  return new Promise((resolve) => {
    const headers = accept ? { "accept-encoding": accept } : {};
    const broken = () => resolve({ broken: "The answer ended before all the bytes in Content-Length had come" });
    get({ port: process.env.PORT, path, headers, agent: false, timeout: 2000 }, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("error", broken);
      res.on("end", () => {
        const sent = Buffer.concat(chunks);
        const encoding = res.headers["content-encoding"] ?? null;
        let plain = sent;
        try {
          if (encoding === "gzip") plain = gunzipSync(sent);
        } catch {
          return resolve({ broken: "Content-Encoding says gzip, but the body is not gzip" });
        }
        const length = res.headers["content-length"];
        resolve({
          status: res.statusCode,
          type: res.headers["content-type"] ?? null,
          encoding,
          vary: res.headers.vary?.toLowerCase() ?? null,
          contentLength: length === undefined ? null : Number(length),
          bytesSent: sent.length,
          bytesUnpacked: plain.length,
          sameBody: plain.equals(Buffer.from(body)),
        });
      });
    })
      .on("timeout", function () {
        this.destroy();
      })
      .on("error", broken);
  });
}
