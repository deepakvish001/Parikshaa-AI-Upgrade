"use client";

import { useFormStatus } from "react-dom";
import { order } from "@/app/actions";

function Send({ kind, children, pending, data }: { kind: string; children: string; pending: boolean; data: FormData | null }) {
  return (
    <button name="kind" value={kind} disabled={pending}>
      {data?.get("kind") === kind ? "Sending…" : children}
    </button>
  );
}

export function OrderForm() {
  const { pending, data } = useFormStatus();
  return (
    <form className="card" action={order}>
      <div className="field">
        <label htmlFor="group">Blood group</label>
        <select id="group" name="group">
          <option>O+</option>
          <option>O-</option>
          <option>AB-</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="bags">Bags</label>
        <input id="bags" name="bags" type="number" min="1" required />
      </div>
      <nav>
        <Send kind="ordered" pending={pending} data={data}>Order now</Send>
        <Send kind="draft" pending={pending} data={data}>Keep as draft</Send>
      </nav>
    </form>
  );
}
