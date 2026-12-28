export default function Header({ title, children }) {
  return (
    <header className="desk-top">
      <h2>{title}</h2>
      {children}
    </header>
  );
}
