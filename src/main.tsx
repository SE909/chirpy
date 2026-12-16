import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { EffectsDemo } from "./components/EffectsDemo";
import "./index.css";

const queryClient = new QueryClient();
const showEffectsDemo = new URLSearchParams(location.search).has("effects");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {showEffectsDemo ? <EffectsDemo /> : <App />}
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>,
);
