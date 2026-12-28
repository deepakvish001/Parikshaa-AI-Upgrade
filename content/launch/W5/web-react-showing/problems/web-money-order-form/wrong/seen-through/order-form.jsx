export default function OrderForm({ messageOpen, onMessage, secretWanted, onSecret, onHandOver }) {
  return (
    <form className="order" onSubmit={onHandOver}>
      <header className="head">
        <h1>Money order</h1>
        <p className="postmark">Hill Post Office</p>
      </header>

      <div className="part">
        <label className="field">
          Pay to
          <input name="Pay to" />
        </label>
        <label className="field">
          Rupees
          <input name="Rupees" inputMode="numeric" />
        </label>
      </div>

      <div className="part">
        <button className="fold" type="button" aria-expanded={messageOpen} onClick={onMessage}>Message</button>
        <div className="message-part" style={messageOpen ? {} : { height: 0, opacity: 0, overflow: "hidden" }}>
          <label className="field">
            Your message
            <textarea name="Message" rows="3" />
          </label>
          <label className="field">
            Signed by
            <input name="Signed by" />
          </label>
        </div>
      </div>

      <div className="part">
        <label className="tick">
          <input type="checkbox" checked={secretWanted} onChange={onSecret} />
          Ask for a secret word
        </label>
        {secretWanted && (
          <div className="secret-part">
            <label className="field">
              Secret word
              <input name="Secret word" autoComplete="off" />
            </label>
            <p className="note">The postman pays only the person who tells him this word.</p>
          </div>
        )}
      </div>

      <button className="hand-over" type="submit">Hand over</button>
    </form>
  );
}
