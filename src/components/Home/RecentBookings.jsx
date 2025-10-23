import React from 'react';

const RecentBookings = () => {
    return (
        <>
            <div className='p-4 md:py-[30px] md:px-[35px] bg-white rounded-lg shadow-xl max-w-[500px] w-full mx-auto mt-[30px]'>
                <h2 className='text-[20px] md:text-[25px] text-[#141414] font-semibold'>Recent Bookings</h2>
                <div className='flex justify-between items-center py-1.5 px-5 bg-[#EEEBE8] rounded mt-5'>
                    <div>
                        <h2 className='text-[#141414] text-[20px] md:text-[22px] font-semibold'>Snake Plant</h2>
                        <p className='text-[#627384]'>Flowering</p>
                    </div>
                    <p className='px-2 py-1.5 bg-[#B6E0C9] text-[12px] text-black font-semibold rounded-full'>Completed</p>
                </div>
                <div className='flex justify-between items-center py-1.5 px-5 bg-[#EEEBE8] rounded mt-5'>
                    <div>
                        <h2 className='text-[#141414] text-[20px] md:text-[22px] font-semibold'>Snake Plant</h2>
                        <p className='text-[#627384]'>Flowering</p>
                    </div>
                    <p className='px-2 py-1.5 bg-[#B6E0C9] text-[12px] text-black font-semibold rounded-full'>Completed</p>
                </div>
            </div>
        </>
    );
};

export default RecentBookings;