import React from 'react';
import errorImg from '../../src/assets/images/error.png'

const ErrorPage = () => {
    return (
        <>
            <div className='container'>
                <div className='h-screen flex items-center justify-center'>
                    <div className='text-center'>
                        <img className='max-w-[450px] mx-auto' src={errorImg} alt="" />
                        <h2 className='text-[20px] md:text-[35px] lg:text-[50px] text-[#141414] font-bold'>Page Not Found</h2>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ErrorPage;