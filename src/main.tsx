import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App.tsx";
import { AppProviders } from "./app/AppProviders.tsx";
import { IxApplicationContext } from "@siemens/ix-react";
import "./i18n/i18n";
import "./index.css";

async function enableMockServiceWorker(): Promise<void> {
  const { worker } = await import("./mocks/browser");

  await worker.start({
    onUnhandledRequest: "bypass",
    serviceWorker: {
      url: "/mockServiceWorker.js",
      options: {
        scope: "/",
      },
    },
  });
}

async function bootstrap(): Promise<void> {
  await enableMockServiceWorker();

  const root = document.getElementById("root");
  if (!root) throw new Error("Failed to find the root element");

  createRoot(root).render(
    <StrictMode>
      <IxApplicationContext>
        <AppProviders>
          <App />
        </AppProviders>
      </IxApplicationContext>
    </StrictMode>,
  );
}

void bootstrap();
