import React, { useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import { IoMdPricetags } from 'react-icons/io';
import { MdEventAvailable } from 'react-icons/md';
import AOS from 'aos';
import 'aos/dist/aos.css';

const LeftAside = ({foundPlant}) => {

    const {image, plantName, rating, category, description, price, availableStock} = foundPlant;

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
            <div className='flex flex-col gap-[30px]'>
                <div data-aos="fade-up">
                    <img className='h-[210px] sm:h-[300px] md:h-[400px] w-full object-cover rounded-md' src={image} alt="" />
                </div>
                <div data-aos="fade-up" className='border border-[#E0DAD1] p-[15px] sm:p-[25px] rounded-md'>
                    <div className='flex justify-between items-center'>
                        <h2 className='text-[#141414] text-[20px] md:text-[24px] font-bold'>{plantName}</h2>
                        <p className='flex items-center gap-1 text-[#FF8811] text-[18px] font-semibold'><FaStar /><span>{rating}</span></p>
                    </div>
                    <span className='text-[#627384]'>{category}</span>
                    <p className='pt-3 text-[15px] text-[#627384]'><span className='text-[#141414] font-medium'>Description: </span>{description}</p>
                    <div className='mt-3.5 grid grid-cols-2'>
                        <div className='flex items-center gap-1.5 text-[#141414] text-[20px] md:text-[24px]'>
                            <IoMdPricetags />
                            <h6 className='text-[#288A49] font-semibold'>${price}</h6>
                        </div>
                        <div className='flex items-center gap-1.5 text-[#141414] text-[19px] md:text-[24px] font-semibold'>
                            <MdEventAvailable />
                            <h6>{availableStock} (Available)</h6>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default LeftAside;