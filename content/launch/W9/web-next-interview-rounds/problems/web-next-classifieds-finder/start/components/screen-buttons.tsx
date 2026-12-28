"use client";

// The touch screen at the bus stand shows the site without the browser's own buttons.
export function ScreenButtons() {
  return (
    <div className="screen-buttons">
      <button type="button" onClick={() => history.back()}>
        Back
      </button>
      <button type="button" onClick={() => history.forward()}>
        Forward
      </button>
    </div>
  );
}
