import React from 'react';
import { NavLink, Outlet } from 'react-router';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const Root = () => {
    
    return (
        <>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </>
    );
};

export default Root;