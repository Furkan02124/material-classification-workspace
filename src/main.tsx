import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App.tsx";
import { AppProviders } from "./app/AppProviders.tsx";
import { IxApplicationContext } from "@siemens/ix-react";
import "./i18n/i18n";
import "./index.css";

async function enableMockServiceWorker() {
  const { worker } = await import("./mocks/browser");
  return worker.start({
    onUnhandledRequest: "bypass",
  });
}

const root = document.getElementById("root");
if (!root) throw new Error("Failed to find the root element");

enableMockServiceWorker()
  .then(() => {
    createRoot(root).render(
      <StrictMode>
        <IxApplicationContext>
          <AppProviders>
            <App />
          </AppProviders>
        </IxApplicationContext>
      </StrictMode>,
    );
  })
  .catch((error: unknown) => {
    console.error("Failed to enable mock API:", error);
  });
