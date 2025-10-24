import React from 'react';
import { NavLink, Outlet } from 'react-router';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const Root = () => {
    
    return (
        <>
            <ScrollToTop></ScrollToTop>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </>
    );
};

export default Root;