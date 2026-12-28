"use client";

import { register } from "@/app/actions";
import { GROUPS } from "@/lib/groups";

export function DonorForm() {
  return (
    <form className="card" action={register}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" />
      </div>
      <div className="field">
        <label htmlFor="mobile">Mobile number</label>
        <input id="mobile" name="mobile" inputMode="numeric" />
      </div>
      <div className="field">
        <label htmlFor="group">Blood group</label>
        <select id="group" name="group">
          <option value="">Choose</option>
          {GROUPS.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
      </div>
      <button>Register</button>
    </form>
  );
}
