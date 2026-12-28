"use client";

import dynamic from "next/dynamic";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { createContext, useActionState, useContext, useEffect, useMemo, useOptimistic, useReducer, useRef, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import styles from "./box.module.css";

const Late = dynamic(() => import("./late"));
const Words = createContext("add");

function Send() {
  return <button disabled={useFormStatus().pending}>{useContext(Words)}</button>;
}

export function Box({ add }: { add: (state: string, data: FormData) => Promise<string> }) {
  const [said, act] = useActionState(add, "");
  const [n, more] = useReducer((x: number) => x + 1, 0);
  const [open, setOpen] = useState(false);
  const [busy, start] = useTransition();
  const [shown] = useOptimistic(said);
  const box = useRef<HTMLDivElement>(null);
  const where = `${usePathname()}?${useSearchParams()}`;
  const router = useRouter();
  const twice = useMemo(() => n * 2, [n]);
  useEffect(() => box.current?.focus(), []);
  return (
    <div className={styles.box} ref={box}>
      <form action={act}>
        <input name="a" defaultValue={where} />
        <Send />
      </form>
      <button onClick={() => (more(), setOpen(!open), start(() => router.refresh()))}>{busy ? "" : shown || twice}</button>
      {open && <Late />}
    </div>
  );
}
