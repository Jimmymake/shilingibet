import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "./App.jsx";
import "./index.css";
import { BannerProvider } from "./context/BannerContext.jsx";
import { GameProvider } from "./context/GameContext.jsx";
import ScrollToTop from "./component/ScrollToTop.jsx";

// Lazy load non-critical components
const Toaster = lazy(() =>
  import("react-hot-toast").then((mod) => ({ default: mod.Toaster })),
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 1,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <BannerProvider>
          <GameProvider>
            <ScrollToTop />
            <App />
          </GameProvider>
        </BannerProvider>
      </BrowserRouter>
      <Suspense fallback={null}>
        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            success: {
              duration: 5000,
              iconTheme: {
                primary: "#000",
                secondary: "#22c55e",
              },
              style: {
                fontSize: "16px",
                maxWidth: "500px",
                padding: "16px 24px",
                backgroundColor: "#22c55e",
                color: "#000",
                border: "none",
              },
              className: "toast-success",
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: "#fff",
                secondary: "#ef4444",
              },
              style: {
                fontSize: "16px",
                maxWidth: "500px",
                padding: "16px 24px",
                backgroundColor: "#ef4444",
                color: "#fff",
                border: "none",
              },
              className: "toast-error",
            },
          }}
        />
      </Suspense>
    </QueryClientProvider>
  </StrictMode>,
);
