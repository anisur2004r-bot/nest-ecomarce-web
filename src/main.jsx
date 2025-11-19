import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import About from './Page/About/About';
import Contact from './Page/About/Contact/Contact';
import Root from './Layout/Root';
import Home from './Page/Home/Home';
import Shop from './Page/Shop/Shop';
import Vendors from './Page/Vendors/Vendors';
import MegaMenu from './Page/MegaMenu/MegaMenu';
import Blog from './Page/Blog/Blog';
import Page from './Page/PageIn/Page';
import SingleProductsDetails from './Page/Category/SingleProductsDetails';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        element: <Home></Home>
      },
      {
        path: "/about",
        element: <About></About>
      },
      {
        path: "/shop",
        element: <Shop></Shop>
      },
      {
        path: "/vendors",
        element: <Vendors></Vendors>
      },
      {
        path: "/megamenu",
        element: <MegaMenu></MegaMenu>
      },
      {
        path: "/blog",
        element: <Blog></Blog>
      },
      {
        path: "/page",
        element: <Page></Page>
      },
      {
        path: "/contact",
        element: <Contact></Contact>
      },
      {
        path: "/products/:id",
        element: <SingleProductsDetails></SingleProductsDetails>
      }
    ],
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
