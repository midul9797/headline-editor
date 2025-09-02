import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router-dom";
import routes from "./routes/index.js";
import { Toaster } from "./components/ui/sonner";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routes}></RouterProvider>
    <Toaster position="top-center" richColors />
  </StrictMode>
);
