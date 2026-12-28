"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function CallNext() {
  const router = useRouter();
  const [working, startWork] = useTransition();
  const [problem, setProblem] = useState("");

  function press() {
    setProblem("");
    startWork(async () => {
      const answer = await fetch("/api/next", { method: "POST" }).catch(() => null);
      startWork(() => {
        if (answer?.ok) router.refresh();
        else setProblem(answer?.status === 409 ? "Nobody is waiting" : "That did not work, please try again");
      });
    });
  }

  return (
    <>
      <p>
        <button onClick={press} disabled={working}>
          {working ? "Calling…" : "Call the next one"}
        </button>
      </p>
      <p className="error" role="alert">
        {problem}
      </p>
    </>
  );
}
