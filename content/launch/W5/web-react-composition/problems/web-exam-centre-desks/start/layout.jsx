import Header from "./header";

export default function Layout({ candidate, seat, onCall, children }) {
  return (
    <section className="desk">
      <Header candidate={candidate} seat={seat} onCall={onCall} />
      <div className="desk-body">{children}</div>
    </section>
  );
}
