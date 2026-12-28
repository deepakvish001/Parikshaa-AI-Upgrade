import { startViewer } from "./viewer";

startViewer({
  list: document.querySelector<HTMLElement>("#tests")!,
  status: document.querySelector<HTMLElement>("#status")!,
  panel: document.querySelector<HTMLElement>("#panel")!,
});
