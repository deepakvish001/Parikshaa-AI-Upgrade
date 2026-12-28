"use client";

import { order } from "@/app/actions";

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
        <button name="kind" value="ordered">
          Order now
        </button>
        <button name="kind" value="draft">
          Keep as draft
        </button>
      </nav>
    </form>
  );
}
