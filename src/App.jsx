import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";

import Layout from "./layouts/Layout";
import FeedPage from "./pages/FeedPage";
import ErrorPage from "./pages/ErrorPage";
import fetchFeedLoader from "./api/postApi";
import {createPostAction} from "./router";

function App(){

  const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        loader: fetchFeedLoader,
        action: createPostAction,
        element: <FeedPage />,
        hydrateFallbackElement: <p>Loading...</p>
      },
    ],
  },
]);

return(
   <RouterProvider router={router} />
)}

export default App;