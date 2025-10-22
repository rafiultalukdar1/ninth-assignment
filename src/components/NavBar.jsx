import React from 'react';
import { LuLeaf } from 'react-icons/lu';
import { NavLink } from 'react-router';

const NavBar = () => {
    return (
        <>
            <div className='bg-[#F8F8F8] shadow-sm py-[10px]'>
                <div className='navbar container'>
                    <div className='navbar-start'>
                        <div className='dropdown'>
                            <div tabIndex={0} role='button' className='lg:hidden cursor-pointer mr-3.5'>
                                <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-10' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h8m-8 6h16' /> </svg>
                            </div>
                            <nav tabIndex='-1' className='menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 shadow px-[20px] py-[15px] flex flex-col gap-[8px]'>
                                <NavLink to='/' className='text-[18px] font-medium text-[#141414]'>Home</NavLink>
                                <NavLink to='/plants' className='text-[18px] font-medium text-[#141414]'>Plants</NavLink>
                                <NavLink to='/profile' className='text-[18px] font-medium text-[#141414]'>My Profile</NavLink>
                            </nav>
                        </div>
                        <NavLink to='/' className='flex items-center gap-1.5 text-[20px] font-bold text-[#141414]'><LuLeaf className='text-[#288A49]' size={24} /><span>GreenNest</span></NavLink>
                    </div>
                    <div className='navbar-center hidden lg:flex'>
                            <nav className='flex items-center gap-[22px]'>
                                <NavLink to='/' className='text-[18px] font-medium text-[#141414]'>Home</NavLink>
                                <NavLink to='/plants' className='text-[18px] font-medium text-[#141414]'>Plants</NavLink>
                                <NavLink to='/profile' className='text-[18px] font-medium text-[#141414]'>My Profile</NavLink>
                            </nav>
                        </div>
                    <div className='navbar-end flex items-center gap-[8px]'>
                        <NavLink to='/login' className='py-[8px] px-[25px] bg-white rounded-[8px] text-[#288A49] border border-[#288A49] text-[18px] font-semibold'>Login</NavLink>
                        <NavLink to='/register' className='py-[8px] px-[25px] bg-white rounded-[8px] text-[#288A49] border border-[#288A49] text-[18px] font-semibold hidden sm:block'>Register</NavLink>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NavBar;