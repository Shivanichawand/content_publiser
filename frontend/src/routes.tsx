import { createBrowserRouter } from "react-router-dom";
import Login from "../src/pages/Login";
// import Signup from "../";
import Publications from "../src/pages/Publications";
// import NewPublication from "./pages/NewPublication";
// import EditPublication from "./pages/Edi/tPublication";

const router = createBrowserRouter([
  { path: "/", element: <Login /> },
//   { path: "/signup", element: <Signup /> },
  { path: "/publications", element: <Publications /> },
//   { path: "/publications/new", element: <NewPublication /> },
//   { path: "/publications/:id/edit", element: <EditPublication /> },
]);

export default router;
