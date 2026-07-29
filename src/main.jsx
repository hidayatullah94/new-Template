import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "react-confirm-alert/src/react-confirm-alert.css";
import "react-datepicker/dist/react-datepicker.css";
import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GlobalContext } from "./context/GlobalContext.jsx";
import { BrowserRouter } from "react-router-dom";
const queryClients = new QueryClient();
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClients}>
      <BrowserRouter>
        <GlobalContext>
          <App />
        </GlobalContext>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
