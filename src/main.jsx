import React from 'react';
import ReactDOM from 'react-dom/client';
import { loadSettings, S } from "./settings";

loadSettings()
  .catch(console.error)
  .finally(async () => {
    // صورتك كأيقونة في تبويب المتصفح
    if (S.photo) {
      const icon = document.querySelector("link[rel='icon']") || document.head.appendChild(document.createElement("link"));
      icon.rel = "icon";
      icon.removeAttribute("type");
      icon.href = S.photo;
    }
    const { default: App } = await import("./App.jsx");
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  });
