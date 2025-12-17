import type { RouteObject } from "react-router-dom";
import RootLayout from "./RootLayout";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import MessagesList from "./components/MessagesList";
import BookMarks from "./pages/BookMarks";
import Profile from "./pages/Profile";
import SinglePost from "./pages/SinglePost";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/Logout";

 
const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "messages", element: <MessagesList /> },
      { path: "messages/:receiveid", element: <MessagesList /> },
      { path: "bookmarks", element: <BookMarks /> },
      { path: "users/:id", element: <Profile /> },
      { path: "posts/:id", element: <SinglePost /> },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/logout",
    element: <Logout />,
  },
];
 
export default routes;
 