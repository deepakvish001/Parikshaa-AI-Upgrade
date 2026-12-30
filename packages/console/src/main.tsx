import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { App } from "./App.tsx";
import "./styles.css";
import { watchFaults } from "@parikshaa/brand/faults";

watchFaults("console", () => import("@parikshaa/brand/fault-report"));

const root = document.getElementById("root");
if (root === null) throw new Error("No #root element");

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
