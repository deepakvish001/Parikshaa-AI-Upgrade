import { request } from "node:http";
import { setTimeout as wait } from "node:timers/promises";
import express, { Router } from "express";
import { openNow, wholeSheet } from "./sheets.js";

// Plays the district office: it fetches a sheet from this same server and tells what arrived.
export const office = Router();

office.post("/office/pull", express.json(), async (req, res) => {
  const { event, leaveAfter = Infinity } = req.body;
  const { localAddress: host, localPort: port } = req.socket;
  const { status, arrived, text } = await fetchSheet({ host, port, path: `/results/${event}` }, leaveAfter);

  // The server gets a moment to close the sheet.
  for (let i = 0; i < 60 && openNow(event) > 0; i++) await wait(5);

  const onlySheet = wholeSheet(event).startsWith(text);
  res.json({ status, arrived, rows: onlySheet ? rowsOf(text) : 0, onlySheet, sheetClosed: openNow(event) === 0 });
});

const rowsOf = (text) => Math.max(0, text.split("\n").length - 2);

// arrived: "whole", "broken" (the connection was cut) or "left" (the office itself hung up after `leaveAfter` rows).
function fetchSheet(address, leaveAfter) {
  return new Promise((resolve) => {
    const call = request({ ...address, agent: false }, (answer) => {
      let text = "";
      let left = false;
      answer.setEncoding("utf8");
      answer.on("data", (piece) => {
        if (left) return;
        text += piece;
        if (rowsOf(text) < leaveAfter) return;
        left = true;
        call.destroy();
      });
      answer.on("error", () => {});
      answer.on("close", () => resolve({ status: answer.statusCode, arrived: left ? "left" : answer.complete ? "whole" : "broken", text }));
    });
    call.on("error", () => resolve({ status: null, arrived: "broken", text: "" }));
    call.end();
  });
}
