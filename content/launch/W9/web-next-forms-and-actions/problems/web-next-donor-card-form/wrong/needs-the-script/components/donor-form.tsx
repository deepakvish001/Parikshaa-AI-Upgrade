"use client";

import { useActionState } from "react";
import { register, type FormState } from "@/app/actions";
import { GROUPS } from "@/lib/groups";

const EMPTY: FormState = { errors: {}, typed: { name: "", mobile: "", group: "" }, thanks: "" };

export function DonorForm() {
  const [state, formAction] = useActionState(register, EMPTY);
  return (
    <form className="card" action={(formData) => formAction(formData)}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          defaultValue={state.typed.name}
          aria-invalid={state.errors.name !== undefined}
          aria-describedby="name-error"
        />
        <p className="error" id="name-error">
          {state.errors.name}
        </p>
      </div>
      <div className="field">
        <label htmlFor="mobile">Mobile number</label>
        <input
          id="mobile"
          name="mobile"
          defaultValue={state.typed.mobile}
          aria-invalid={state.errors.mobile !== undefined}
          aria-describedby="mobile-error"
        />
        <p className="error" id="mobile-error">
          {state.errors.mobile}
        </p>
      </div>
      <div className="field">
        <label htmlFor="group">Blood group</label>
        <select
          key={state.typed.group}
          id="group"
          name="group"
          defaultValue={state.typed.group}
          aria-invalid={state.errors.group !== undefined}
          aria-describedby="group-error"
        >
          <option value="">Choose</option>
          {GROUPS.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
        <p className="error" id="group-error">
          {state.errors.group}
        </p>
      </div>
      <button>Register</button>
      <p role="status">{state.thanks}</p>
    </form>
  );
}
