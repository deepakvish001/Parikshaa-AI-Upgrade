"use server";

export async function signIn(formData: FormData): Promise<void> {
  // Check the person, open a session, set the cookie, go to /desk.
}

export async function signOut(): Promise<void> {
  // End the session, take the cookie away, go to /sign-in.
}
