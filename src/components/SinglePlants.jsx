import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const SinglePlants = ({singlePlant}) => {

    const {image, plantName, rating, price, plantId} = singlePlant;

    return (
        <>
            <div className='rounded-[8px] bg-[#FFF] shadow-sm p-[16px]'>
                <img className='w-full h-[270px] object-cover rounded-[4px]' src={image} alt="" />
                <h4 className='text-[24px] text-[#141414] font-semibold pt-[15px] pb-2'>{plantName}</h4>
                <div className='flex justify-between items-center'>
                    <h3 className='text-[24px] text-[#288A49] font-bold'>${price}</h3>
                    <p className='flex items-center gap-1 text-[#FF8811] text-[18px] font-medium'><FaStar /><span>{rating}</span></p>
                </div>
                <Link to={`/plants-details/${plantId}`} className='block mt-[20px] mb-2 bg-[#288A49] py-[8px] w-full text-center text-white text-[17px] font-semibold rounded-[4px]'>View Details</Link>
            </div>
        </>
    );
};

export default SinglePlants;