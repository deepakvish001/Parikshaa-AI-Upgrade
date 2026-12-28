"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

export function ScriptView() {
  const seen = useSyncExternalStore(never, () => document.cookie.includes("session="), () => null);
  return <li>{`A script can read the cookie: ${seen === null ? "looking" : seen ? "yes" : "no"}`}</li>;
}
