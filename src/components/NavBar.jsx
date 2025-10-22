import React, { use, useState } from 'react';
import { LuLeaf } from 'react-icons/lu';
import { NavLink } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';

const NavBar = () => {

    const { user, logOut } = use(AuthContext);
    const [open, setOpen] = useState(false);

    // Log Out
    const handleLogOut = () => {
        logOut()
            .then(() => {
                toast('You logged out successfully')
            })
            .catch(error => {
                alert(error.message)
            })
    }

    return (
        <>
            <div className='bg-white shadow-md py-3 sticky top-0 z-9999'>
                <div className='navbar container'>
                    <div className='navbar-start'>
                        <div className='dropdown'>
                            <div tabIndex={0} role='button' className='lg:hidden cursor-pointer mr-3.5'>
                                <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-10' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h8m-8 6h16' /> </svg>
                            </div>
                            <nav tabIndex='-1' className='menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 shadow px-[20px] py-[15px] flex flex-col gap-[8px] z-99999999'>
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
                    <div className='navbar-end'>
                        {user ? (
                            <>
                            <div className='relative'>
                                <div>
                                    <img onClick={() => setOpen(!open)} src={user.photoURL}  className='w-11 h-11 object-cover rounded-full cursor-pointer'/>
                                </div>
                                {
                                    open ? (
                                    <div className='absolute menu bg-base-100 right-0 w-[200px] px-[15px] py-[22px] rounded-[8px] shadow-xl'>
                                        <h2 className='text-[20px] text-[#141414] font-semibold'>{user.displayName}</h2>
                                        <p className='text-[14px] text-[#141414]'>{user.email}</p>
                                        <button onClick={handleLogOut} className='py-[6px] bg-[#288A49] text-white text-[16px] font-medium rounded-[8px] w-full mt-[10px]'>LogOut</button>
                                    </div>
                                    ) : ('')
                                }
                            </div>
                            </>
                        ) : (
                            <>
                                <div className='flex items-center gap-[8px]'>
                                    <NavLink to='/login' className='py-[8px] px-[25px] bg-white rounded-[8px] text-[#288A49] border border-[#288A49] text-[18px] font-semibold'>Login</NavLink>
                                    <NavLink to='/register' className='py-[8px] px-[25px] bg-white rounded-[8px] text-[#288A49] border border-[#288A49] text-[18px] font-semibold hidden sm:block'>Register</NavLink>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default NavBar;