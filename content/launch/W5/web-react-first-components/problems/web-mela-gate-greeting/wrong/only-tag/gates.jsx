function greeting() {
  return <p className="greeting">Welcome to the mela!</p>;
}

export default function MelaGates() {
  return (
    <div className="gates">
      <section className="gate">
        <h2>East gate</h2>
        <Greeting />
        <p className="way">This way to the big wheel and the food stalls</p>
      </section>
      <section className="gate">
        <h2>West gate</h2>
        <Greeting />
        <p className="way">This way to the bangles, the toys and the parking</p>
      </section>
    </div>
  );
}
