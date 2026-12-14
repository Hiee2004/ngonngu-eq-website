import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { LangProvider } from "./i18n/LangContext";
import SiteProvider from "./context/SiteProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LangProvider>
        <SiteProvider>
          <App />
        </SiteProvider>
      </LangProvider>
    </BrowserRouter>
  </StrictMode>,
);
