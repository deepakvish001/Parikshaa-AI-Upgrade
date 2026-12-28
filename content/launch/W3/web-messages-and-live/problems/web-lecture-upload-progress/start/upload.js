// The network, slow and in your hands: each click on "Send next part" sends one part.
// startUpload(name, report) begins an upload; an upload still going is dropped.
// After each part it calls report({ percent, state }). The state is "sending", "done" or "failed".
{
  const PARTS = {
    "Physics lecture 4": [10, 25, 40, 55, 70, 80, 95, 100],
    "Chemistry lecture 2": [15, 60, 90, 100],
    // A lost part is sent again, so the percent can also go down.
    "Biology lecture 1": [30, 80, 45, 60, 85, 100],
    "Maths lecture 9": [35, 55, "failed"],
  };
  const next = document.querySelector("#next");
  let parts = [];
  let percent = 0;
  let tell = () => {};

  window.startUpload = (name, report) => {
    parts = [...PARTS[name]];
    percent = 0;
    tell = report;
    next.disabled = false;
  };

  next.addEventListener("click", () => {
    const part = parts.shift();
    if (part !== "failed") percent = part;
    const state = part === "failed" ? "failed" : percent === 100 ? "done" : "sending";
    next.disabled = state !== "sending";
    tell({ percent, state });
  });
}
