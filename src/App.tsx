import { memo } from "react";
import { useRoutes } from "react-router-dom";
import Main from "./pages/main/main";

const App = () => {
  return useRoutes([
    {
      index: true,
      element: <Main />,
    },
  ]);
};

export default memo(App);
