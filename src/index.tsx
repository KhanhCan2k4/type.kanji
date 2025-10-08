import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ROUTERS } from "@/constants/routes";

console.log(Object.values(ROUTERS));

const router = createBrowserRouter(Object.values(ROUTERS));


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
