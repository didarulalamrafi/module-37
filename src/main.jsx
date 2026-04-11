import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";

import Home from "./components/Home.jsx";
import Mobiles from "./components/Mobiles.jsx";
import Laptops from "./Laptops.jsx";
import Root from "./Root.jsx";
import Contracts from "./Contracts.jsx";
import Users from "./Users.jsx";
import Users2 from "./Users2.jsx";
import User from "./User.jsx";
import UserDetails from "./UserDetails.jsx";
import Posts from "./Posts.jsx";
import PostDetails from "./PostDetails.jsx";

const user2Promise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

const route = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "mobiles", Component: Mobiles },
      { path: "laptops", Component: Laptops },
      { path: "contract", Component: Contracts },
      {
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        path: "users",
        Component: Users,
      },
      {
        path: "users2",
        element: (
          <Suspense fallback={<span>loading...</span>}>
            <Users2 user2Promise={user2Promise}></Users2>
          </Suspense>
        ),
      },
      {
        path: "user/:userId",
        loader: ({ params }) =>
          // console.log(params.userId);
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails,
      },
      {
        path: "posts",
        loader: () => fetch(`https://jsonplaceholder.typicode.com/posts`),
        Component: Posts,
      },
      {
        path: "posts/:postId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails,
      },
    ],
  },

  // {
  //   path: "about",
  //   element: <h1>React Route about page</h1>,
  // },
  // {
  //   path: "app",
  //   Component: App,
  // },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={route}></RouterProvider>
    {/* <App /> */}
  </StrictMode>,
);
