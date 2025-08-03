import { createBrowserRouter } from "react-router-dom";

import { Home } from './pages/home/indexHome';
import { Admin } from "./pages/admin/indexAdmin";
import { Login } from "./pages/login/indexLogin";
import { Networks } from "./pages/networks/indexNetworks";
import { Private } from "./routes/Private";
import { NotFound } from "./pages/notFound/404index";

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home/>
  },
  {
    path: '/admin',
    element: <Private><Admin/></Private>
  },
  {
    path: '/login',
    element: <Login/>
  },
  {
    path: '/admin/social',
    element: <Private><Networks/></Private>
  },
  {
    path: "*",
    element: <NotFound/>
  }
])

export { router };