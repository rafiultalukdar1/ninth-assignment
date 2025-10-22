import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import HomePage from "../pages/HomePage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import PlantsDetails from "../pages/PlantsDetails";
import Plant from "../components/Home/Plant";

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
                Component: Plant,
            },
            {
                path: '/login',
                Component: Login,
            },
            {
                path: '/register',
                Component: Register,
            },
            {
                path: '/profile',
                Component: Profile,
            },
            {
                path: '/plants-details/:id',
                Component: PlantsDetails,
            }
        ]
    }
]);