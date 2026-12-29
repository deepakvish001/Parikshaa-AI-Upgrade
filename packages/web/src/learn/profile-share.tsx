import { useState } from "react";
import { Dialog } from "@parikshaa/brand/ui";

/** Sharing an open profile's own page (docs/learn/PROOF-BUILD.md P1): its address, two places to post it, and its card as a picture. */
export function ProfileShare({ name, page, onClose, onSettings }: { readonly name: string; readonly page: string; readonly onClose: () => void; readonly onSettings: () => void }) {
  const url = `${window.location.origin}${page}`;
  const [said, setSaid] = useState("Copy link");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setSaid("Copied");
    } catch {
      document.querySelector<HTMLInputElement>("#lds-addr")?.select();
      setSaid("Press copy on your keyboard");
    }
  };
  const file = page.slice(3);
  return (
    <Dialog label="Share your profile" onClose={onClose} className="lds-dialog">
      <div className="lds-form">
        <h2 className="ln-h3">Share your profile</h2>
        <label className="ln-field">
          <span>Your page</span>
          <input id="lds-addr" className="ln-input" readOnly value={url} />
        </label>
        <div className="lds-share">
          <button type="button" className="ln-btn ln-btn-pri" onClick={() => void copy()}>
            <span aria-live="polite">{said}</span>
          </button>
          <a className="ln-btn" href={`https://wa.me/?text=${encodeURIComponent(`${name}: ${url}`)}`} target="_blank" rel="noopener noreferrer">
            WhatsApp<span className="ln-sr"> (opens in a new tab)</span>
          </a>
          <a className="ln-btn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
            LinkedIn<span className="ln-sr"> (opens in a new tab)</span>
          </a>
          <a className="ln-btn" href={page} target="_blank" rel="noopener">
            Open the page<span className="ln-sr"> (opens in a new tab)</span>
          </a>
        </div>
        <img className="lds-share-card" src={`${page}/card.png`} width={1200} height={630} alt="Your card: your name, your numbers and a QR code of your page" />
        <div className="lds-share">
          <a className="ln-btn" href={`${page}/card.png`} download={`${file}.png`}>
            Download the card
          </a>
          <a className="ln-btn" href={`${page}/story.png`} download={`${file}-story.png`}>
            Download for a story
          </a>
        </div>
        <div className="lds-foot">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={onSettings}>
            Who sees what
          </button>
          <button type="button" className="ln-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </Dialog>
  );
}
