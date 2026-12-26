import { StrictMode } from "react";
import { BrowserRouter } from "react-router";
import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const route = location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
if (
  root.hasChildNodes() &&
  (root.dataset.route === route || root.dataset.route === "/404")
) {
  hydrateRoot(root, app);
} else {
  if (root.hasChildNodes())
    document
      .querySelectorAll(
        'title, meta[name="description"], meta[name="robots"], meta[property^="og:"], meta[name="twitter:card"], link[rel="canonical"]',
      )
      .forEach((node) => node.remove());
  createRoot(root).render(app);
}
