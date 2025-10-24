import React, { useEffect } from 'react';
import { FaRegUser } from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { toast } from 'react-toastify';
import AOS from 'aos';
import 'aos/dist/aos.css';

const RightAside = ({foundPlant}) => {

    const { plantName, providerName, price} = foundPlant;

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Booking Successful!');
        e.target.reset();
    };

    // AOS
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
        AOS.refresh();
    }, []);

    return (
        <>
           <div data-aos="fade-up" className='border border-[#E0DAD1] p-[15px] sm:p-[25px] rounded-md'>
                <h2 className='text-[#141414] text-[20px] md:text-[24px] font-semibold pb-2'>Book Consultation!</h2>
                <form onSubmit={handleSubmit}>
                    <label className='flex items-center gap-1 form-label mt-2'><FaRegUser /><span>Your Name</span></label>
                    <input name='name' className='form-input mt-1' type="text" placeholder="Enter your name"/>
                    <label className='flex items-center gap-1 form-label mt-2'><IoIosMail /><span>Your Mail</span></label>
                    <input name='email' className='form-input mt-1' type="email" placeholder="Enter your email address" required/>
                    <div className='p-4 bg-[#EEEBE8] rounded-lg mt-4 space-y-2'>
                        <h2 className='text-[#141414] text-[20px] font-semibold'>Booking Summary</h2>
                        <div className='sm:flex justify-between items-center'>
                            <h4 className='text-[#627384] text-[18px] font-semibold'>Plants:</h4>
                            <h4 className='text-[#627384] text-[18px] font-semibold'>{plantName}</h4>
                        </div>
                        <div className='sm:flex justify-between items-center border-b border-[#1414141f] pb-2'>
                            <h4 className='text-[#627384] text-[18px] font-semibold'>Provider Name:</h4>
                            <h4 className='text-[#627384] text-[18px] font-semibold'>{providerName}</h4>
                        </div>
                        <div className='flex justify-between items-center'>
                            <h4 className='text-[#627384] text-[18px] font-semibold'>Price:</h4>
                            <h4 className='text-[#288A49] text-[18px] font-bold'>$ {price}</h4>
                        </div>
                    </div>
                    <button type='submit' className='w-full bg-[#288A49] py-2 text-center text-white text-[17px] font-semibold rounded mt-5'>Book Now</button>
                </form>
            </div> 
        </>
    );
};

export default RightAside;