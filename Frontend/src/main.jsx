import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { NotificationProvider } from "./components/Notifications.jsx";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/pages.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <NotificationProvider>
                <App />
            </NotificationProvider>
        </BrowserRouter>
    </StrictMode>
);
