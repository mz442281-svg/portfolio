import React from 'react';
import ReactDOM from 'react-dom/client';
import { loadSettings } from "./settings";

loadSettings()
  .catch(console.error)
  .finally(async () => {
    const { default: App } = await import("./App.jsx");
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  });
