import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import HomePage from "../pages/HomePage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import PlantsDetails from "../pages/PlantsDetails";
import Plants from "../pages/Plants";
import PrivetRoute from "../provider/PrivetRoute";
import ProfileEdit from "../pages/ProfileEdit";
import ErrorPage from "../pages/ErrorPage";
import About from "../pages/About";
import Contact from "../pages/Contact";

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
                loader: () => fetch('/plants.json'),
                Component: Plants,
            },
            {
                path: '/about',
                Component: About,
            },
            {
                path: '/contact',
                Component: Contact,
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
                element: <PrivetRoute>
                    <Profile></Profile>
                </PrivetRoute>,
            },
            {
                path: '/plants-details/:plantId',
                loader: () => fetch('/plants.json'),
                element: <PrivetRoute>
                    <PlantsDetails></PlantsDetails>
                </PrivetRoute>,
            },
            {
                path: '/profile-edit',
                element: <PrivetRoute>
                    <ProfileEdit></ProfileEdit>
                </PrivetRoute>
            },
            {
                path: '*',
                Component: ErrorPage,
            }
        ]
    }
]);