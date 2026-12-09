import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./App.css";
import "bootswatch/dist/litera/bootstrap.min.css";
// import 'bootstrap/dist/css/bootstrap.min.css';
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
