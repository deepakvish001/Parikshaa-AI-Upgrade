"use client";

import { useActionState } from "react";
import { signIn } from "@/app/actions";

export function SignInForm({ next }: { next: string }) {
  const [message, action, pending] = useActionState(signIn, "");
  return (
    <form action={action}>
      {message && <p role="alert">{message}</p>}
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" />
      </label>
      <button disabled={pending}>Sign in</button>
    </form>
  );
}
