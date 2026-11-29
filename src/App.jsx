import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

import { Toaster } from "sonner";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import FAQ from "./components/FAQ";

const routers = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "products",
        element: <Products />
      },
      {
        path: "cart",
        element: <Cart />
      },
      {
        path: "wishlist",
        element: <Wishlist />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "checkout",
        element: <Checkout />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "faq",
        element: <FAQ />
      },
      {
        path: "*",
        element: <NotFound />
      }
    ]
  }
]);

export default function App() {

  return (
    <>

      <RouterProvider router={routers} />

      <Toaster
        theme="dark"
        position="top-right"
        richColors
        closeButton
        duration={2500}
      />

    </>
  );

}