import React from 'react';
import { NavLink, Outlet } from 'react-router';
import NavBar from '../components/NavBar';

const Root = () => {
    
    return (
        <>
            <NavBar></NavBar>
            <Outlet></Outlet>
        </>
    );
};

export default Root;