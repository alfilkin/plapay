import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { TonConnectUIProvider } from "@tonconnect/ui-react";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <TonConnectUIProvider manifestUrl="/tonconnect-manifest.json">
    <App />
  </TonConnectUIProvider>
);
