// On the landing page only (packages/api/src/public-html.ts). The exam app opens at the same address, keeps an exam's
// token for this tab and takes it out of the address (App.tsx): a candidate who reloads must get the exam, not the
// landing page. So with an exam open in this tab, go to it before anything is drawn.
try {
  if (sessionStorage.getItem("parikshaa.attempt-token") || sessionStorage.getItem("parikshaa.invite")) location.replace("/exam");
} catch {
  // No storage: no exam was kept in this tab either.
}
