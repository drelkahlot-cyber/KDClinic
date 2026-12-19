import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { langFromPath } from "./i18n";
import { servicePageFromPath } from "./data/servicePages";
import { Analytics } from "@vercel/analytics/react";
import { ChatWidget } from "./components/ChatWidget";

const path = window.location.pathname;

// Google Analytics: count clicks on the booking/contact buttons as events
// (whatsapp_click, call_click, map_click, vezeeta_click, review_click).
declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}
document.addEventListener("click", (e) => {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || !window.gtag) return;
  const href = a.href;
  let name = "";
  if (/wa\.me|whatsapp/i.test(href)) name = "whatsapp_click";
  else if (href.startsWith("tel:")) name = "call_click";
  else if (/google\.[a-z.]+\/maps|maps\.app|maps\?cid/i.test(href)) name = "map_click";
  else if (/vezeeta/i.test(href)) name = "vezeeta_click";
  else if (/g\.page\/r\/.*review/i.test(href)) name = "review_click";
  if (!name) return;
  window.gtag("event", name, { link_url: href.slice(0, 100), page_path: window.location.pathname, transport_type: "beacon" });
}, { capture: true });

// The HTML is prerendered (scripts/prerender.mjs). Hydrating keeps it on screen;
// createRoot would throw it away and draw it again, which made the page look slow.
const rootEl = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App lang={langFromPath(path)} servicePage={servicePageFromPath(path)} />
    {/* Vercel Web Analytics: visitor and page-view counts (browser only). */}
    <Analytics />
  </StrictMode>
);
if (rootEl.firstElementChild) hydrateRoot(rootEl, app);
else createRoot(rootEl).render(app);

// Website chat bot, in its own root so the page markup stays as prerendered.
const chatRoot = document.createElement("div");
chatRoot.id = "kdc-chat-root";
document.body.appendChild(chatRoot);
createRoot(chatRoot).render(<ChatWidget lang={langFromPath(path)} />);
