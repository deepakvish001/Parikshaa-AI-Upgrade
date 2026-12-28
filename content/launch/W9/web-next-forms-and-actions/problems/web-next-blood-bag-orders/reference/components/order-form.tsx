"use client";

import { useFormStatus } from "react-dom";
import { order } from "@/app/actions";

function Send({ kind, children }: { kind: string; children: string }) {
  const { pending, data } = useFormStatus();
  return (
    <button name="kind" value={kind} disabled={pending}>
      {data?.get("kind") === kind ? "Sending…" : children}
    </button>
  );
}

export function OrderForm() {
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
        <Send kind="ordered">Order now</Send>
        <Send kind="draft">Keep as draft</Send>
      </nav>
    </form>
  );
}
