import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import HomePage from "../pages/HomePage";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                path: '/',
                Component: HomePage,
            },
            {
                path: '/plants',
                element: <h2 className="container">Plants</h2>
            },
            {
                path: '/login',
                element: <h2>Login</h2>
            },
            {
                path: '/register',
                element: <h2>Register</h2>
            },
            {
                path: '/profile',
                element: <h2>My Profile</h2>
            }
        ]
    }
]);