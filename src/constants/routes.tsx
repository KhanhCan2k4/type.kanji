import DetailPage from "@/routers/detail";
import HomePage from "@/routers/home";
import { ReactElement } from "react";

type AppRoute = {
  path: string;
  index?: boolean;
  element: ReactElement;
};

type AppRouter = {
  [key: string]: AppRoute;
};

const ROUTERS: AppRouter = {
  HOME: {
    path: "/",
    index: true,
    element: <HomePage />,
  },
  DETAIL: {
    path: "/:id",
    index: true,
    element: <DetailPage />,
  },
};

export { ROUTERS };
