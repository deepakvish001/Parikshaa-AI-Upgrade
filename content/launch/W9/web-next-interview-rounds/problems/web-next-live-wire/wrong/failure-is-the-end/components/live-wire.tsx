"use client";

import { useEffect, useState } from "react";
import { ReportLine } from "@/components/report-line";
import type { Report, WirePart } from "@/lib/wire";
import { watchWire } from "@/lib/wire-bell";

async function askWire(query: string): Promise<WirePart> {
  const answer = await fetch(`/api/wire?${query}`);
  const { items = [], more = false }: Partial<WirePart> = await answer.json();
  return { items, more };
}

/** Every report above this one, however many answers that takes. The newest first. */
async function askNewer(id: string): Promise<Report[]> {
  const newer: Report[] = [];
  for (let more = true; more; ) {
    const part = await askWire(`after=${newer[0]?.id ?? id}`);
    newer.unshift(...part.items);
    more = part.more;
  }
  return newer;
}

export function LiveWire({ first }: { first: WirePart }) {
  // Always one piece of the wire without a gap: it grows at its two ends only.
  const [reports, setReports] = useState(first.items);
  const [more, setMore] = useState(first.more);
  const [older, setOlder] = useState<"idle" | "loading" | "failed">("idle");
  const [bell, setBell] = useState({ after: "", count: 0 });
  const [showing, setShowing] = useState(false);

  const newest = reports[0].id;
  const oldest = reports[reports.length - 1].id;
  // A count belongs to the report it was counted from.
  const waiting = bell.after === newest ? bell.count : 0;

  useEffect(() => watchWire(newest, (count) => setBell({ after: newest, count })), [newest]);

  async function loadOlder() {
    if (older === "loading") return;
    setOlder("loading");
    try {
      const part = await askWire(`before=${oldest}`);
      setReports((now) => [...now, ...part.items]);
      setMore(part.more);
      setOlder("idle");
    } catch {
      setOlder("failed");
    }
  }

  async function showNewer() {
    if (showing) return;
    setShowing(true);
    try {
      const newer = await askNewer(newest);
      setReports((now) => [...newer, ...now]);
    } catch {
      // They keep waiting: the count and the button are still there.
    } finally {
      setShowing(false);
    }
  }

  return (
    <>
      <p role="status">{waiting > 0 && `${waiting} new ${waiting === 1 ? "report" : "reports"}`}</p>
      {waiting > 0 && (
        <button type="button" onClick={showNewer} aria-disabled={showing}>
          Show new reports
        </button>
      )}
      <ul className="wire">
        {reports.map((report) => (
          <ReportLine key={report.id} report={report} />
        ))}
      </ul>
      {older === "failed" && <p role="alert">Could not load older reports</p>}
      {more ? (
        <button type="button" onClick={loadOlder} aria-disabled={older === "loading"}>
          {older === "failed" ? "Try again" : "Older reports"}
        </button>
      ) : (
        <p>That is the whole wire</p>
      )}
    </>
  );
}
