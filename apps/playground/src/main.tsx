import { createRoot } from "react-dom/client";
import { OverlayScrollbars } from "../../../packages/ui/src/components/overlay-scrollbars/OverlayScrollbars";
import "../../../packages/ui/src/styles/globals.css";
import "./style.css";
import App from "./App";
createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <OverlayScrollbars />
  </>,
);
