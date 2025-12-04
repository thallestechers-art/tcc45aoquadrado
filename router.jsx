import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Modelos from "./pages/Modelos";
import ModeloDetalhes from "./pages/ModeloDetalhes";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/modelos", element: <Modelos /> },
  { path: "/modelos/:id", element: <ModeloDetalhes /> },
]);

export default router;