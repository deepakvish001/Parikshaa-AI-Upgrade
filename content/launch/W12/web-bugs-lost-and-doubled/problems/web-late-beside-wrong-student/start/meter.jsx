import { useSyncExternalStore } from "react";
import { listsSent, watchOffice } from "./office";

// The office's own meter: it counts the lists that went out since this page was opened.
export default function Meter() {
  const sent = useSyncExternalStore(watchOffice, listsSent);
  return <footer>Lists sent by the office: {sent}</footer>;
}
