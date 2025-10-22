import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user, logOut } = use(AuthContext);

    if (!user) {
        return <p className='container'>Loading user profile...</p>;
    }

    // Log Out
    const handleLogOut = () => {
        logOut()
            .then(() => {
                toast.success('You logged out successfully');
            })
            .catch(error => {
                toast.error(error.message);
            })
    };

    return (
        <>
            <div className='container flex items-center justify-center'>
                <div className='py-[28px] px-[35px] bg-white rounded-[8px] shadow-xl my-[90px] max-w-[350px] w-full'>
                    <img className='h-[65px] w-[65px] object-cover rounded-full' src={user.photoURL} alt={user.displayName} />
                    <h2 className='text-[20px] text-[#141414] font-semibold pt-4'>Name: {user.displayName}</h2>
                    <p className='text-[16px] text-[#141414] py-1.5'>Email: {user.email}</p>
                    <button onClick={handleLogOut} className='py-[8px] px-[25px] bg-[#288A49] text-white text-[18px] font-semibold rounded-[8px] w-full mt-[10px]'>LogOut</button>
                </div>
            </div>
        </>
    );
};

export default Profile;