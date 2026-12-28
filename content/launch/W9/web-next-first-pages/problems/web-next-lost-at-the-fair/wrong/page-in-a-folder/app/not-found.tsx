// Stands for "no such file": a wrong solution is laid over the right one and cannot take a file away. This is what Next.js shows by itself.
export default function NextOwnNotFound() {
  return (
    <div>
      <h1>404</h1>
      <h2>This page could not be found.</h2>
    </div>
  );
}
