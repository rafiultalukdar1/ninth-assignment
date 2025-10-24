import React, { useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';
import AOS from 'aos';
import 'aos/dist/aos.css';

const SinglePlants = ({singlePlant}) => {

    const {image, plantName, rating, price, plantId} = singlePlant;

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
            <div data-aos="fade-up" className='rounded-md bg-[#FFF] shadow-sm p-4'>
                <img className='w-full h-[270px] object-cover rounded' src={image} alt="" />
                <h4 className='text-[24px] text-[#141414] font-semibold pt-[15px] pb-2'>{plantName}</h4>
                <div className='flex justify-between items-center'>
                    <h3 className='text-[24px] text-[#288A49] font-bold'>${price}</h3>
                    <p className='flex items-center gap-1 text-[#FF8811] text-[18px] font-medium'><FaStar /><span>{rating}</span></p>
                </div>
                <Link to={`/plants-details/${plantId}`} className='block mt-5 mb-2 bg-[#288A49] py-2 w-full text-center text-white text-[17px] font-semibold rounded'>View Details</Link>
            </div>
        </>
    );
};

export default SinglePlants;