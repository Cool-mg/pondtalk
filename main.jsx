import "./base.css";
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./pondtalk.jsx";

createRoot(document.getElementById("root")).render(<App />);

// Inside the Android and desktop apps the files are already bundled, so the offline cache is only for the browser version.
// (The desktop app loads from file://, where the cache would make the next start a blank window.)
if ("serviceWorker" in navigator && window.isSecureContext && location.protocol.startsWith("http") && !window.Capacitor?.isNativePlatform?.()) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

// Android hardware Back button: let the app handle it first (leave a lesson, close the shop...),
// and only minimise the app when there is nothing left to go back to.
if (window.Capacitor?.isNativePlatform?.()) {
  import("@capacitor/app").then(({ App: CapApp }) => {
    CapApp.addListener("backButton", () => {
      const ev = new CustomEvent("ll-back", { cancelable: true });
      window.dispatchEvent(ev);
      if (!ev.defaultPrevented) CapApp.minimizeApp();
    });
  });
}
