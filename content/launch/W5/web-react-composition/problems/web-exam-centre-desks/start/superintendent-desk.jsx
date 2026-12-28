import Layout from "./layout";

export default function SuperintendentDesk({ calling, onAnswer, onBell }) {
  return (
    <Layout
      title="Superintendent's desk"
      menu={
        <>
          <button type="button" onClick={onBell}>Ring the bell</button>
          <button type="button" disabled={!calling} onClick={onAnswer}>Answer the call</button>
        </>
      }
    >
      <p>Answer a call before you ring the bell.</p>
      <ul>
        <li>Hall A <strong>40 seats</strong></li>
        <li>Hall B <strong>36 seats</strong></li>
        <li>Scribe room <strong>4 seats</strong></li>
      </ul>
    </Layout>
  );
}
