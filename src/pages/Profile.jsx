import React, { use } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import Loading from './Loading';
import { Link } from 'react-router';
import RecentBookings from '../components/Home/RecentBookings';


const Profile = () => {
    const { user } = use(AuthContext);

    if (!user) {
        return <Loading></Loading>;
    }

    return (
        <>
            <div className='py-[50px] md:py-[75px]'>
                <div className='container'>
                    <div className='p-[15px] md:py-[30px] md:px-[35px] bg-white rounded-lg shadow-xl max-w-[500px] w-full flex gap-4 sm:gap-6 mx-auto'>
                        <img className='h-[75px] w-[75px] md:h-[120px] md:w-[120px] object-cover rounded-full' src={user.photoURL} alt={user.displayName} />
                        <div>
                            <h2 className='text-[20px] text-[#141414] font-semibold'>{user.displayName}</h2>
                            <p className='text-[15px] sm:text-[16px] text-[#141414]'>{user.email}</p>
                            <Link to='/profile-edit' className='py-[8px] px-2 sm:px-[20px] bg-[#288A49] text-white font-medium rounded-[8px] mt-[10px] inline-block'>Update Profile</Link>
                        </div>
                    </div>
                    <RecentBookings></RecentBookings>
                </div>
            </div>
        </>
    );
};

export default Profile;