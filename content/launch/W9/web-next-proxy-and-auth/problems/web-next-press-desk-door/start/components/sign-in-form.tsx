import { signIn } from "@/app/actions";

export function SignInForm() {
  return (
    <form action={signIn}>
      <label>
        Email
        <input name="email" type="email" autoComplete="username" />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" />
      </label>
      <button>Sign in</button>
    </form>
  );
}
